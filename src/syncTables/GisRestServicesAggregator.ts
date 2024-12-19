import * as coda from "@codahq/packs-sdk";
import { makeNumberSchema, makeObjectSchema, makeStringSchema } from "../helpers";

// Schema for the aggregated services table
const AggregatedServicesSchema = makeObjectSchema({
  properties: {
    name: makeStringSchema({
      description: "Name of the service",
    }),
    type: makeStringSchema({
      description: "Type of service (FeatureServer, MapServer, etc)",
    }),
    url: makeStringSchema({
      description: "URL of the service",
      codaType: coda.ValueHintType.Url,
    }),
    parentUrl: makeStringSchema({
      description: "URL of the parent service",
      codaType: coda.ValueHintType.Url,
    }),
    parentName: makeStringSchema({
      description: "Name of the parent service",
    }),
    depth: makeNumberSchema({
      description: "Depth in the service hierarchy (0 = root)",
    }),
    path: makeStringSchema({
      description: "Full path in the service hierarchy",
    }),
    hasChildren: makeStringSchema({
      description: "Whether this service has child services or layers",
    }),
    serviceType: makeStringSchema({
      description: "Type of service (Directory, Service, Layer)",
    }),
    itemCount: makeNumberSchema({
      description: "Number of child items",
    }),
    metadata: makeObjectSchema({
      properties: {
        description: makeStringSchema({
          description: "Service description",
        }),
        copyrightText: makeStringSchema({
          description: "Copyright information",
        }),
        capabilities: makeStringSchema({
          description: "Service capabilities",
        }),
        version: makeNumberSchema({
          description: "Service version",
        }),
        lastUpdated: makeStringSchema({
          description: "Last update timestamp",
          codaType: coda.ValueHintType.DateTime,
        }),
      },
      displayProperty: "description",
    }),
  },
  displayProperty: "name",
  idProperty: "url",
  featuredProperties: ["name", "type", "parentName", "depth", "serviceType"],
});

export const GisRestServicesAggregatorTable: coda.SyncTableOptions<
  string,
  string,
  [],
  typeof AggregatedServicesSchema,
  coda.SyncExecutionContext
> = {
  name: "AllGisServices",   
  description: "Hierarchical view of all GIS services",
  identityName: "AllGisServices",
  schema: AggregatedServicesSchema,
  formula: {
    name: "SyncAllServices",
    description: "Syncs all available GIS services",
    parameters: [],
    execute: async function (
      [], 
      context: coda.SyncExecutionContext
    ): Promise<coda.GenericSyncFormulaResult> {
      // Define type that matches our schema
      type ServiceRecord = {
        [key: string]: any; // Add index signature
        name: string;
        type: string;
        url: string;
        parentUrl: string | null;
        parentName: string;
        depth: number;
        path: string;
        hasChildren: boolean;
        serviceType: string;
        itemCount: number;
        metadata: {
          description?: string;
          copyrightText?: string;
          capabilities?: string;
          version?: number;
          lastUpdated?: string;
        };
      };

      const allServices: ServiceRecord[] = [];
      const MAX_CONCURRENT = 10;
      const MAX_DEPTH = 2;
      const CHUNK_SIZE = 25;

      // Cache for service info to prevent redundant requests
      const serviceInfoCache = new Map<string, any>();

      async function fetchServiceInfo(url: string) {
        // Check cache first
        if (serviceInfoCache.has(url)) {
          return serviceInfoCache.get(url);
        }

        const response = await context.fetcher.fetch({
          method: "GET",
          url: coda.withQueryParams(url, { f: "json" }),
        });
        
        // Cache the result
        serviceInfoCache.set(url, response.body);
        return response.body;
      }

      async function processServices(services: any[], parentUrl: string | null = null, depth: number = 0): Promise<ServiceRecord[]> {
        if (depth > MAX_DEPTH) return [];

        // Process all services in this batch in parallel
        const results = await Promise.all(
          services.map(async service => {
            try {
              const serviceInfo = await fetchServiceInfo(service.url);
              const results: ServiceRecord[] = [];

              // Add current service
              results.push({
                name: service.name,
                type: service.type,
                url: service.url,
                parentUrl,
                parentName: parentUrl ? 
                  (await fetchServiceInfo(parentUrl)).name : 
                  "Root",
                depth,
                path: parentUrl ? 
                  `${(await fetchServiceInfo(parentUrl)).name} / ${service.name}` : 
                  service.name,
                hasChildren: !!(serviceInfo.services || serviceInfo.layers),
                serviceType: getServiceType(serviceInfo),
                itemCount: (serviceInfo.services?.length || 0) + (serviceInfo.layers?.length || 0),
                metadata: {
                  description: serviceInfo.serviceDescription || serviceInfo.description,
                  copyrightText: serviceInfo.copyrightText,
                  capabilities: serviceInfo.capabilities,
                  version: serviceInfo.currentVersion,
                  lastUpdated: serviceInfo.currentVersion ? new Date().toISOString() : undefined,
                },
              });

              // Process child services and layers if not at max depth
              if (depth < MAX_DEPTH) {
                if (serviceInfo.services) {
                  const childServices = await processServices(serviceInfo.services, service.url, depth + 1);
                  results.push(...childServices);
                }

                if (serviceInfo.layers) {
                  // Add all layers at once (no additional requests needed)
                  results.push(...serviceInfo.layers.map(layer => ({
                    name: layer.name,
                    type: "Layer",
                    url: `${service.url}/${layer.id}`,
                    parentUrl: service.url,
                    parentName: service.name,
                    depth: depth + 1,
                    path: `${service.name} / ${layer.name}`,
                    hasChildren: false,
                    serviceType: "Feature Layer",
                    itemCount: 0,
                    metadata: {
                      description: layer.description,
                      capabilities: layer.capabilities,
                      version: serviceInfo.currentVersion,
                      lastUpdated: serviceInfo.currentVersion ? new Date().toISOString() : undefined,
                    },
                  })));
                }
              }

              return results;
            } catch (error) {
              console.error(`Error processing service ${service.url}:`, error);
              return [];
            }
          })
        );

        return results.flat();
      }

      try {
        console.log("Starting service crawl...");
        
        // Get root service info first
        const rootUrl = "https://services6.arcgis.com/z6WYi9VRHfgwgtyW/ArcGIS/rest/services";
        const rootInfo = await fetchServiceInfo(rootUrl);
        
        if (!rootInfo.services) {
          throw new coda.UserVisibleError("No services found at root URL");
        }

        // Process all services in parallel
        const allServices = await processServices([{
          name: "Root",
          type: "Directory",
          url: rootUrl
        }], null, 0);

        console.log(`Completed crawl, found ${allServices.length} services`);
        return {
          result: allServices as any[],
        };

      } catch (error) {
        if (error instanceof Error) {
          throw new coda.UserVisibleError(
            `Failed to fetch services: ${error.message}\n` +
            "Try checking the service endpoints manually"
          );
        }
        throw error;
      }
    },
  },
};

// Helper functions
async function getServiceName(url: string, context: coda.SyncExecutionContext): Promise<string> {
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(url, { f: "json" }),
    });
    return response.body.name || url.split('/').slice(-2, -1)[0];
  } catch {
    return url.split('/').slice(-2, -1)[0];
  }
}

function getServiceType(serviceInfo: any): string {
  if (serviceInfo.services) return "Directory";
  if (serviceInfo.layers) return "Service";
  if (serviceInfo.type === "Feature Layer") return "Layer";
  return "Unknown";
} 