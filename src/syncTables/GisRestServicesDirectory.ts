// {root}/src/syncTables/GisRestServicesDirectory.ts

import * as coda from "@codahq/packs-sdk";
import console from "console";
import { getServiceSchema } from "../schemas/dynamicSchemas";

// Define the schema type that matches Coda's requirements
type ServiceSchema = coda.ObjectSchemaDefinition<string, string> & {
  properties: {
    name: coda.Schema;
    type: coda.Schema;
    url: coda.Schema;
    [key: string]: coda.Schema;
  };
  type: coda.ValueType.Object;
  identity: coda.Identity;
};

export const GisRestServicesDirectorySyncTable: coda.DynamicSyncTableOptions<
  string,
  string,
  [],
  ServiceSchema,
  coda.SyncExecutionContext
> = {
  name: "GisRestServices",
  description: "Syncs with ArcGIS REST services directories",
  identityName: "GisRestService",
  
  listDynamicUrls: async function (context) {
    try {
      // Get the list of providers from our provider table
      const response = await context.fetcher.fetch({
        method: "GET",
        url: "https://services6.arcgis.com/z6WYi9VRHfgwgtyW/ArcGIS/rest/services?f=pjson",
      });

      // Validate and transform the services
      const services = response.body.services || [];
      
      // Map services to dynamic URLs with descriptive display names
      const dynamicUrls = services.map(service => ({
        display: `${service.name} (${service.type})`,
        value: service.url,
      }));

      // Sort by display name for easier navigation
      dynamicUrls.sort((a, b) => a.display.localeCompare(b.display));

      return dynamicUrls;
    } catch (error) {
      console.error("Error in listDynamicUrls:", error);
      throw new coda.UserVisibleError(
        `Failed to fetch services: ${error.message}\n` +
        "Please check if the service endpoints are accessible."
      );
    }
  },

  getName: async function (context: coda.SyncExecutionContext) {
    if (!context.sync?.dynamicUrl) {
      throw new coda.UserVisibleError("No dynamic URL provided");
    }
    const response = await context.fetcher.fetch({
      method: "GET", 
      url: `${context.sync.dynamicUrl}?f=pjson`,
    });

    // Get the name directly from the service
    const name = response.body.name;
    if (!name) {
      // If no name is found, extract it from the URL as a fallback
      const urlParts = context.sync.dynamicUrl.split('/');
      return urlParts[urlParts.length - 2] || "ArcGIS Service";
    }
    
    return name;
  },

  getDisplayUrl: async function (context: coda.SyncExecutionContext) {
    if (!context.sync?.dynamicUrl) {
      throw new coda.UserVisibleError("No dynamic URL provided");
    }
    return context.sync.dynamicUrl;
  },

  getSchema: async function (context: coda.SyncExecutionContext) {
    if (!context.sync?.dynamicUrl) {
      throw new coda.UserVisibleError("No dynamic URL provided");
    }
    const schema = await getServiceSchema(context, context.sync.dynamicUrl);
    return {
      ...schema,
      identity: {
        name: "GisRestService",
        packId: 36680,
      },
    } as ServiceSchema;
  },

  formula: {
    name: "SyncGisService",
    description: "Syncs data from an ArcGIS REST service",
    parameters: [],
    execute: async function ([], context: coda.SyncExecutionContext) {
      if (!context.sync?.dynamicUrl) {
        throw new coda.UserVisibleError("No dynamic URL provided");
      }

      try {
        const baseUrl = context.sync.dynamicUrl;
        console.log(`Fetching service info from: ${baseUrl}`);
        
        // First check if this is a service directory or feature layer
        const serviceResponse = await context.fetcher.fetch({
          method: "GET",
          url: coda.withQueryParams(baseUrl, { f: "json" }),
        });

        const serviceInfo = serviceResponse.body;
        console.log(`Service type detected: ${serviceInfo.type || 'Directory'}`);

        // If it's a service directory, return list of services
        if (serviceInfo.services) {
          console.log(`Found ${serviceInfo.services.length} services in directory`);
          return {
            result: serviceInfo.services.map(service => ({
              name: service.name,
              type: service.type,
              url: service.url,
              serviceType: "Directory Service",
              itemCount: serviceInfo.services.length,
            })),
          };
        }

        // If it's a feature service with layers, return the layers
        if (serviceInfo.layers) {
          console.log(`Found ${serviceInfo.layers.length} layers in feature service`);
          return {
            result: serviceInfo.layers.map(layer => ({
              name: layer.name,
              type: "Layer",
              url: `${baseUrl}/${layer.id}`,
              id: layer.id,
              geometryType: layer.geometryType,
              description: layer.description || 'No description available',
              serviceType: "Feature Service Layer",
              minScale: layer.minScale,
              maxScale: layer.maxScale,
              defaultVisibility: layer.defaultVisibility,
            })),
          };
        }

        // If it's a feature layer, query the features
        if (serviceInfo.type === "Feature Layer") {
          const queryUrl = `${baseUrl}/query`;
          console.log(`Querying features from: ${queryUrl}`);
          
          // Get the count of features
          const countResponse = await context.fetcher.fetch({
            method: "GET",
            url: coda.withQueryParams(queryUrl, {
              f: "json",
              returnCountOnly: true,
              where: "1=1"
            }),
          });

          const totalCount = countResponse.body.count || 0;
          const maxRecords = 1000;
          console.log(`Found ${totalCount} features (fetching in batches of ${maxRecords})`);

          interface Feature {
            attributes: {
              [key: string]: any;
              NAME?: string;
              name?: string;
              OBJECTID?: number;
            };
          }

          const allFeatures: Array<Record<string, any>> = [];
          let batchNumber = 1;
          for (let offset = 0; offset < totalCount; offset += maxRecords) {
            console.log(`Fetching batch ${batchNumber} (offset: ${offset})`);
            const response = await context.fetcher.fetch({
              method: "GET",
              url: coda.withQueryParams(queryUrl, {
                f: "json",
                outFields: "*",
                where: "1=1",
                returnGeometry: false,
                resultOffset: offset,
                resultRecordCount: maxRecords,
              }),
            });

            if (response.body.features) {
              const features = (response.body.features as Feature[]).map(feature => ({
                ...feature.attributes,
                url: baseUrl,
                type: "Feature",
                name: feature.attributes.NAME || 
                      feature.attributes.name || 
                      `Feature ${feature.attributes.OBJECTID}`,
                serviceType: "Feature Layer Record",
                batchNumber,
                totalFeatures: totalCount,
              }));
              allFeatures.push(...features);
              console.log(`Added ${features.length} features from batch ${batchNumber}`);
            }
            batchNumber++;
          }

          console.log(`Successfully fetched all ${allFeatures.length} features`);
          return {
            result: allFeatures,
          };
        }

        // If we can't determine the type, return an empty result with explanation
        console.log(`Unknown service type: ${JSON.stringify(serviceInfo, null, 2)}`);
        return {
          result: [{
            name: "Unknown Service Type",
            type: "Error",
            url: baseUrl,
            serviceType: "Unknown",
            error: "Could not determine service type",
            serviceInfo: JSON.stringify(serviceInfo, null, 2),
          }],
        };

      } catch (error) {
        console.error('Error in sync execution:', error);
        if (error instanceof Error) {
          throw new coda.UserVisibleError(
            `Failed to fetch data: ${error.message}\n` +
            `URL: ${context.sync.dynamicUrl}\n` +
            `Try accessing the URL directly in a browser with ?f=json appended`
          );
        }
        throw error;
      }
    },
  },
};

