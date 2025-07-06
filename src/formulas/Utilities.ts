import * as coda from '@codahq/packs-sdk';
import { pack } from '../pack';

// Utility formula to get detailed information about a service
pack.addFormula({
  name: 'ServiceInfo',
  description: 'Gets comprehensive information about an ArcGIS REST service',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'url',
      description: 'The URL of the service',
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: {
    type: coda.ValueType.Object,
    properties: {
      name: { type: coda.ValueType.String },
      type: { type: coda.ValueType.String },
      description: { type: coda.ValueType.String },
      url: {
        type: coda.ValueType.String,
        codaType: coda.ValueHintType.Url,
      },
      version: { type: coda.ValueType.Number },
      capabilities: { type: coda.ValueType.String },
      copyrightText: { type: coda.ValueType.String },
      maxRecordCount: { type: coda.ValueType.Number },
      supportedQueryFormats: { type: coda.ValueType.String },
      hasVersionedData: { type: coda.ValueType.Boolean },
      supportsDisconnectedEditing: { type: coda.ValueType.Boolean },
      hasStaticData: { type: coda.ValueType.Boolean },
      hasAttachments: { type: coda.ValueType.Boolean },
      supportsRollbackOnFailure: { type: coda.ValueType.Boolean },
      lastModified: {
        type: coda.ValueType.String,
        codaType: coda.ValueHintType.DateTime,
      },
    },
  },
  execute: async function ([url]: [string], context: coda.ExecutionContext) {
    try {
      const response: any = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, { f: 'json' }),
      });

      const serviceInfo = response.body;

      return {
        name: serviceInfo.name || 'Unnamed Service',
        type: serviceInfo.type || 'Unknown Type',
        description:
          serviceInfo.description ||
          serviceInfo.serviceDescription ||
          'No description available',
        url: url,
        version: serviceInfo.currentVersion || 0,
        capabilities: serviceInfo.capabilities || 'None',
        copyrightText: serviceInfo.copyrightText || '',
        maxRecordCount: serviceInfo.maxRecordCount || 1000,
        supportedQueryFormats: serviceInfo.supportedQueryFormats || 'JSON',
        hasVersionedData: serviceInfo.hasVersionedData || false,
        supportsDisconnectedEditing:
          serviceInfo.supportsDisconnectedEditing || false,
        hasStaticData: serviceInfo.hasStaticData || false,
        hasAttachments: serviceInfo.hasAttachments || false,
        supportsRollbackOnFailure:
          serviceInfo.supportsRollbackOnFailure || false,
        lastModified: serviceInfo.lastModified || new Date().toISOString(),
      };
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        throw new coda.UserVisibleError(
          `Error fetching service info: ${error.message}`
        );
      }
      throw new coda.UserVisibleError('Error fetching service info');
    }
  },
});

// Utility formula to list layers in a service with detailed information
pack.addFormula({
  name: 'ListLayers',
  description:
    'Lists layers in an ArcGIS REST service with comprehensive details',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'url',
      description: 'The URL of the service',
    }),
  ],
  resultType: coda.ValueType.Array,
  items: {
    type: coda.ValueType.Object,
    properties: {
      id: { type: coda.ValueType.Number },
      name: { type: coda.ValueType.String },
      url: {
        type: coda.ValueType.String,
        codaType: coda.ValueHintType.Url,
      },
      type: { type: coda.ValueType.String },
      geometryType: { type: coda.ValueType.String },
      description: { type: coda.ValueType.String },
      copyrightText: { type: coda.ValueType.String },
      defaultVisibility: { type: coda.ValueType.Boolean },
      minScale: { type: coda.ValueType.Number },
      maxScale: { type: coda.ValueType.Number },
      canModifyLayer: { type: coda.ValueType.Boolean },
      canScaleSymbols: { type: coda.ValueType.Boolean },
      hasAttachments: { type: coda.ValueType.Boolean },
      hasLabels: { type: coda.ValueType.Boolean },
      capabilities: { type: coda.ValueType.String },
      maxRecordCount: { type: coda.ValueType.Number },
    },
  },
  execute: async function ([url]: [string], context: coda.ExecutionContext) {
    try {
      const response: any = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, { f: 'json' }),
      });

      const serviceInfo = response.body;

      if (!serviceInfo.layers) {
        throw new coda.UserVisibleError(
          'This service does not have any layers.'
        );
      }

      return serviceInfo.layers.map(
        (layer: {
          id: number;
          name: string;
          type: string;
          geometryType: string;
          description?: string;
          copyrightText?: string;
          defaultVisibility?: boolean;
          minScale?: number;
          maxScale?: number;
          canModifyLayer?: boolean;
          canScaleSymbols?: boolean;
          hasAttachments?: boolean;
          hasLabels?: boolean;
          capabilities?: string;
          maxRecordCount?: number;
        }) => ({
          id: layer.id,
          name: layer.name,
          url: `${url}/${layer.id}`,
          type: layer.type || 'Feature Layer',
          geometryType: layer.geometryType || 'Unknown',
          description: layer.description || 'No description available',
          copyrightText: layer.copyrightText || '',
          defaultVisibility: layer.defaultVisibility !== false,
          minScale: layer.minScale || 0,
          maxScale: layer.maxScale || 0,
          canModifyLayer: layer.canModifyLayer || false,
          canScaleSymbols: layer.canScaleSymbols || false,
          hasAttachments: layer.hasAttachments || false,
          hasLabels: layer.hasLabels || false,
          capabilities: layer.capabilities || 'Query',
          maxRecordCount: layer.maxRecordCount || 1000,
        })
      );
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        throw new coda.UserVisibleError(
          `Error listing layers: ${error.message}`
        );
      }
      throw new coda.UserVisibleError('Error listing layers');
    }
  },
});

// Utility formula to query features from a layer with advanced options
pack.addFormula({
  name: 'QueryFeatures',
  description:
    'Queries features from an ArcGIS REST feature layer with advanced options. ' +
    'The returned features will be an array of objects, where each object represents a feature. ' +
    'The properties of each feature object will depend on the schema of the feature layer. ' +
    'Use the InspectService formula to get the schema of a specific layer.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'url',
      description: 'The URL of the feature layer',
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'where',
      description:
        "The WHERE clause for the query (e.g., 'POPULATION > 1000000')",
      optional: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'outFields',
      description:
        "Comma-separated list of fields to include (e.g., 'NAME,POPULATION,AREA')",
      optional: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Boolean,
      name: 'returnGeometry',
      description: 'Whether to include geometry in the results',
      optional: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'orderByFields',
      description:
        "Comma-separated list of fields to sort by (e.g., 'POPULATION DESC,NAME ASC')",
      optional: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'resultOffset',
      description: 'The starting record number for the results',
      optional: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'resultRecordCount',
      description: 'The maximum number of records to return',
      optional: true,
    }),
  ],
  resultType: coda.ValueType.Array,
  items: {
    type: coda.ValueType.Object,
    properties: {}, // Generic object schema, actual properties determined by the layer
  },
  execute: async function (
    [
      url,
      where,
      outFields,
      returnGeometry,
      orderByFields,
      resultOffset,
      resultRecordCount,
    ]: [string, string?, string?, boolean?, string?, number?, number?],
    context: coda.ExecutionContext
  ) {
    try {
      const queryUrl = coda.withQueryParams(`${url}/query`, {
        f: 'json',
        where: where || '1=1',
        outFields: outFields || '*',
        returnGeometry: returnGeometry || false,
        orderByFields: orderByFields || '',
        resultOffset: resultOffset || 0,
        resultRecordCount: resultRecordCount || 1000,
        returnZ: false,
        returnM: false,
        outSR: 4326, // WGS84
      });

      const response: any = await context.fetcher.fetch({
        method: 'GET',
        url: queryUrl,
      });

      const features = response.body.features;

      if (!features) {
        throw new coda.UserVisibleError('No features found for this query.');
      }

      return features.map(
        (feature: {
          attributes: Record<string, any>;
          geometry?: {
            type: string;
            coordinates: number[][];
          };
        }) => {
          const result = { ...feature.attributes };
          if (returnGeometry && feature.geometry) {
            result.geometry = feature.geometry;
          }
          return result;
        }
      );
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        throw new coda.UserVisibleError(
          `Error querying features: ${error.message}`
        );
      }
      throw new coda.UserVisibleError('Error querying features');
    }
  },
});

// Utility formula to inspect a service and get its schema
pack.addFormula({
  name: 'InspectService',
  description:
    'Inspects an ArcGIS REST service or layer and returns detailed schema information',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'url',
      description: 'The URL of the service or layer to inspect',
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: coda.makeObjectSchema({
    type: coda.ValueType.Object,
    properties: {
      type: { type: coda.ValueType.String },
      name: { type: coda.ValueType.String },
      description: { type: coda.ValueType.String },
      layers: {
        type: coda.ValueType.Array,
        items: {
          type: coda.ValueType.Object,
          properties: {
            id: { type: coda.ValueType.Number },
            name: { type: coda.ValueType.String },
            type: { type: coda.ValueType.String },
            geometryType: { type: coda.ValueType.String },
          },
        },
      },
      capabilities: { type: coda.ValueType.String },
      maxRecordCount: { type: coda.ValueType.Number },
    },
  }),
  execute: async function ([url]: [string], context: coda.ExecutionContext) {
    try {
      const response: any = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, { f: 'json' }),
      });

      const serviceInfo = response.body;

      // Check if this is a feature layer
      if (serviceInfo.type === 'Feature Layer') {
        return {
          type: 'Feature Layer',
          name: serviceInfo.name,
          description: serviceInfo.description || '',
          geometryType: serviceInfo.geometryType,
          fields: serviceInfo.fields.map(
            (field: {
              name: string;
              type: string;
              alias: string;
              length?: number;
              nullable?: boolean;
              editable?: boolean;
              domain?: any;
            }) => ({
              name: field.name,
              type: field.type,
              alias: field.alias,
              length: field.length,
              nullable: field.nullable,
              editable: field.editable,
              domain: field.domain,
            })
          ),
          capabilities: serviceInfo.capabilities,
          maxRecordCount: serviceInfo.maxRecordCount,
          relationships: serviceInfo.relationships || [],
          indexes: serviceInfo.indexes || [],
        };
      }

      // For other service types
      return {
        type: serviceInfo.type || 'Unknown',
        name: serviceInfo.name,
        description:
          serviceInfo.description || serviceInfo.serviceDescription || '',
        layers: (serviceInfo.layers || []).map(
          (layer: {
            id: number;
            name: string;
            type: string;
            geometryType: string;
          }) => ({
            id: layer.id,
            name: layer.name,
            type: layer.type,
            geometryType: layer.geometryType,
          })
        ),
        capabilities: serviceInfo.capabilities || '',
        maxRecordCount: serviceInfo.maxRecordCount || 1000,
      };
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        throw new coda.UserVisibleError(
          `Error inspecting service: ${error.message}`
        );
      }
      throw new coda.UserVisibleError('Error inspecting service');
    }
  },
});

// Utility formula to validate a service URL
pack.addFormula({
  name: 'ValidateServiceUrl',
  description:
    'Validates an ArcGIS REST service URL and returns service information if valid',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'url',
      description: 'The URL to validate',
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: {
    type: coda.ValueType.Object,
    properties: {
      isValid: { type: coda.ValueType.Boolean },
      message: { type: coda.ValueType.String },
      serviceType: { type: coda.ValueType.String },
      version: { type: coda.ValueType.Number },
    },
  },
  execute: async function ([url]: [string], context: coda.ExecutionContext) {
    try {
      const response: any = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, { f: 'json' }),
      });

      const serviceInfo: any = response.body;

      if (serviceInfo.error) {
        return {
          isValid: false,
          message: serviceInfo.error.message || 'Invalid service URL',
          serviceType: 'Unknown',
          version: 0,
        };
      }

      return {
        isValid: true,
        message: 'Valid service URL',
        serviceType: serviceInfo.type || 'Unknown',
        version: serviceInfo.currentVersion || 0,
      };
    } catch (error: unknown) {
      if (error instanceof Error) {
        return {
          isValid: false,
          message: `Error validating URL: ${error.message}`,
          serviceType: 'Unknown',
          version: 0,
        };
      }
      return {
        isValid: false,
        message: 'Error validating URL',
        serviceType: 'Unknown',
        version: 0,
      };
    }
  },
});

// Utility formula to get metadata about a service
pack.addFormula({
  name: 'GetServiceMetadata',
  description: 'Retrieves detailed metadata about an ArcGIS REST service',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'url',
      description: 'The URL of the service',
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: {
    type: coda.ValueType.Object,
    properties: {
      name: { type: coda.ValueType.String },
      type: { type: coda.ValueType.String },
      description: { type: coda.ValueType.String },
      copyrightText: { type: coda.ValueType.String },
      maxRecordCount: { type: coda.ValueType.Number },
      supportedQueryFormats: { type: coda.ValueType.String },
      capabilities: { type: coda.ValueType.String },
      spatialReference: {
        type: coda.ValueType.Object,
        properties: {
          wkid: { type: coda.ValueType.Number },
          latestWkid: { type: coda.ValueType.Number },
        },
      },
      initialExtent: {
        type: coda.ValueType.Object,
        properties: {
          xmin: { type: coda.ValueType.Number },
          ymin: { type: coda.ValueType.Number },
          xmax: { type: coda.ValueType.Number },
          ymax: { type: coda.ValueType.Number },
        },
      },
      documentInfo: {
        type: coda.ValueType.Object,
        properties: {
          title: { type: coda.ValueType.String },
          author: { type: coda.ValueType.String },
          comments: { type: coda.ValueType.String },
          subject: { type: coda.ValueType.String },
          category: { type: coda.ValueType.String },
          keywords: { type: coda.ValueType.String },
        },
      },
    },
  },
  execute: async function ([url]: [string], context: coda.ExecutionContext) {
    try {
      const response: any = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, { f: 'json' }),
      });

      const serviceInfo: any = response.body;

      return {
        name: serviceInfo.name || 'Unnamed Service',
        type: serviceInfo.type || 'Unknown',
        description:
          serviceInfo.description || serviceInfo.serviceDescription || '',
        copyrightText: serviceInfo.copyrightText || '',
        maxRecordCount: serviceInfo.maxRecordCount || 1000,
        supportedQueryFormats: serviceInfo.supportedQueryFormats || 'JSON',
        capabilities: serviceInfo.capabilities || '',
        spatialReference: serviceInfo.spatialReference || {
          wkid: 4326,
          latestWkid: 4326,
        },
        initialExtent: serviceInfo.initialExtent || {
          xmin: -180,
          ymin: -90,
          xmax: 180,
          ymax: 90,
        },
        documentInfo: serviceInfo.documentInfo || {
          title: '',
          author: '',
          comments: '',
          subject: '',
          category: '',
          keywords: '',
        },
      };
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        throw new coda.UserVisibleError(
          `Error fetching service metadata: ${error.message}`
        );
      }
      throw new coda.UserVisibleError('Error fetching service metadata');
    }
  },
});
