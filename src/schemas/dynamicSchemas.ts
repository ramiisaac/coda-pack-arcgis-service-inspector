import * as coda from '@codahq/packs-sdk';
import {
  makeArraySchema,
  makeNumberSchema,
  makeObjectSchema,
  makeStringSchema,
} from '../helpers';

// Cache for schema definitions to avoid redundant fetches
const schemaCache = new Map<
  string,
  { schema: coda.Schema; timestamp: number }
>();
const CACHE_TTL = 3600000; // 1 hour in milliseconds

// Helper function to get cached schema or fetch new one
async function getCachedSchema(
  context: coda.ExecutionContext,
  url: string,
  fetcher: () => Promise<coda.Schema>
): Promise<coda.Schema> {
  const cached = schemaCache.get(url);
  const now = Date.now();

  if (cached && now - cached.timestamp < CACHE_TTL) {
    return cached.schema;
  }

  const schema = await fetcher();
  schemaCache.set(url, { schema, timestamp: now });
  return schema;
}

// Enhanced field type mapping with domain support
function getFieldSchema(field: any): coda.Schema {
  const baseSchema = {
    description: field.alias || field.name,
  };

  // Handle different field types
  switch (field.type) {
    case 'esriFieldTypeOID':
    case 'esriFieldTypeInteger':
    case 'esriFieldTypeSmallInteger':
      return makeNumberSchema({
        ...baseSchema,
        precision: 0,
      });

    case 'esriFieldTypeDouble':
    case 'esriFieldTypeSingle':
      return makeNumberSchema({
        ...baseSchema,
        precision: 2,
      });

    case 'esriFieldTypeDate':
      return makeStringSchema({
        ...baseSchema,
        codaType: coda.ValueHintType.DateTime,
      });

    case 'esriFieldTypeString':
      return makeStringSchema(baseSchema);

    case 'esriFieldTypeGeometry':
      return makeStringSchema({
        ...baseSchema,
        // codaType: coda.ValueHintType.GeoJson,
      });

    case 'esriFieldTypeBlob':
      return makeStringSchema({
        ...baseSchema,
        codaType: coda.ValueHintType.ImageReference,
      });

    case 'esriFieldTypeGlobalID':
    case 'esriFieldTypeGUID':
      return makeStringSchema({
        ...baseSchema,
        // codaType: coda.ValueHintType.Id,
      });

    case 'esriFieldTypeRaster':
      return makeStringSchema({
        ...baseSchema,
        codaType: coda.ValueHintType.ImageReference,
      });

    case 'esriFieldTypeXML':
      return makeStringSchema({
        ...baseSchema,
        codaType: coda.ValueHintType.Html,
      });

    default:
      return makeStringSchema(baseSchema);
  }
}

// Schema for service metadata
const ServiceMetadataSchema = makeObjectSchema({
  properties: {
    created: makeStringSchema({
      description: 'Creation date',
      codaType: coda.ValueHintType.DateTime,
    }),
    modified: makeStringSchema({
      description: 'Last modified date',
      codaType: coda.ValueHintType.DateTime,
    }),
    access: makeStringSchema({
      description: 'Access level',
    }),
    status: makeStringSchema({
      description: 'Service status',
    }),
    owner: makeStringSchema({
      description: 'Service owner',
    }),
    tags: makeArraySchema({
      type: coda.ValueType.Array,
      items: makeStringSchema(),
      description: 'Service tags',
    }),
  },
  displayProperty: 'modified',
});

// Schema for spatial reference
const SpatialReferenceSchema = makeObjectSchema({
  properties: {
    wkid: makeNumberSchema({
      description: 'Well-known ID of the spatial reference system',
    }),
    latestWkid: makeNumberSchema({
      description: 'Latest well-known ID',
    }),
    wkt: makeStringSchema({
      description: 'Well-known text representation',
    }),
  },
  displayProperty: 'wkid',
});

// Get service schema with enhanced error handling
export function getServiceSchema(
  _context: coda.ExecutionContext,
  _url: string
): coda.Schema {
  const properties: coda.ObjectSchemaProperties = {
    name: makeStringSchema({
      description: 'Name of the service or feature',
    }),
    type: makeStringSchema({
      description: 'Type of the service or feature',
    }),
    url: makeStringSchema({
      description: 'URL of the service or feature',
      codaType: coda.ValueHintType.Url,
    }),
    serviceType: makeStringSchema({
      description: 'Category of service',
    }),
    description: makeStringSchema({
      description: 'Service description',
    }),
    version: makeNumberSchema({
      description: 'Service version',
    }),
    capabilities: makeArraySchema({
      type: coda.ValueType.Array,
      items: makeStringSchema(),
      description: 'Available capabilities',
    }),
    metadata: ServiceMetadataSchema,
    spatialReference: SpatialReferenceSchema,
  };

  return makeObjectSchema({
    properties,
    displayProperty: 'name',
    idProperty: 'url',
    featuredProperties: ['name', 'type', 'serviceType', 'description'],
    description: 'ArcGIS REST service information',
  });
}

// Get feature layer schema with enhanced error handling
export async function getFeatureLayerSchema(
  context: coda.ExecutionContext,
  url: string
): Promise<coda.Schema> {
  return getCachedSchema(context, url, async () => {
    try {
      const response: any = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(url, { f: 'json' }),
        cacheTtlSecs: 3600,
      });

      const data: any = response.body;
      const properties: coda.ObjectSchemaProperties = {
        objectId: makeNumberSchema({
          description: 'Object ID',
        }),
        type: makeStringSchema({
          description: 'Feature type',
        }),
      };

      if (data.fields) {
        data.fields.forEach((field: any) => {
          if (!field.name.match(/^(OBJECTID|SHAPE)$/i)) {
            properties[field.name] = getFieldSchema(field);
          }
        });
      }

      if (data.hasAttachments) {
        properties.attachments = makeArraySchema(
          makeObjectSchema({
            properties: {
              id: makeNumberSchema({
                description: 'Attachment ID',
              }),
              name: makeStringSchema({
                description: 'Attachment name',
              }),
              contentType: makeStringSchema({
                description: 'Attachment content type',
              }),
              size: makeNumberSchema({
                description: 'Attachment size in bytes',
              }),
              url: makeStringSchema({
                description: 'Attachment URL',
                codaType: coda.ValueHintType.Url,
              }),
            },
            displayProperty: 'name',
          }),
          {
            description: 'Feature attachments',
          }
        );
      }

      return makeObjectSchema({
        properties,
        displayProperty: data.displayField || 'name',
        idProperty: data.objectIdField || 'objectId',
        featuredProperties: [
          data.objectIdField || 'objectId',
          data.displayField || 'name',
          'type',
          ...(data.fields
            ?.filter((f: any) => !f.name.match(/^(OBJECTID|SHAPE)$/i))
            .slice(0, 5)
            .map((f: any) => f.name) || []),
        ],
        description: 'ArcGIS feature layer information',
      });
    } catch (error: unknown) {
      console.error('Error fetching feature layer schema:', error);
      if (error instanceof Error) {
        throw new coda.UserVisibleError(
          `Failed to fetch feature layer schema: ${error.message}`
        );
      }
      throw new coda.UserVisibleError('Failed to fetch feature layer schema');
    }
  });
}
