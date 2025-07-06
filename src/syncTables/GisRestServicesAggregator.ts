import * as coda from '@codahq/packs-sdk';
import { ServiceInfo } from '../types';

export const GisRestServicesAggregatorSchema = coda.makeObjectSchema({
  properties: {
    url: {
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.Url,
      required: false,
    },
    name: {
      type: coda.ValueType.String,
      required: false,
    },
    layers: {
      type: coda.ValueType.Array,
      items: coda.makeObjectSchema({
        properties: {
          id: { type: coda.ValueType.Number },
          name: { type: coda.ValueType.String },
          type: { type: coda.ValueType.String },
          geometryType: { type: coda.ValueType.String },
        },
      }),
      description: 'List of layers in the service',
    },
    statistics: {
      type: coda.ValueType.Object,
      properties: {
        totalFeatures: {
          type: coda.ValueType.Number,
          required: false,
        },
        lastUpdate: {
          type: coda.ValueType.String,
          codaType: coda.ValueHintType.DateTime,
          required: false,
        },
        updateFrequency: {
          type: coda.ValueType.String,
          required: false,
        },
        maxRecordCount: {
          type: coda.ValueType.Number,
          required: false,
        },
      },
      required: false,
    },
    metadata: {
      type: coda.ValueType.Object,
      properties: {
        description: {
          type: coda.ValueType.String,
          required: false,
        },
        copyrightText: {
          type: coda.ValueType.String,
          required: false,
        },
        credits: {
          type: coda.ValueType.String,
          required: false,
        },
        status: {
          type: coda.ValueType.Number,
          required: false,
        },
        lastSync: {
          type: coda.ValueType.String,
          codaType: coda.ValueHintType.DateTime,
          required: false,
        },
        nextSync: {
          type: coda.ValueType.String,
          codaType: coda.ValueHintType.DateTime,
          required: false,
        },
        tags: {
          type: coda.ValueType.String,
          required: false,
        },
      },
      required: false,
    },
  },
  displayProperty: 'name',
  idProperty: 'url',
  featuredProperties: ['name', 'url'],
});

interface GisRestServicesAggregatorParams {
  baseUrl: string;
}

export const GisRestServicesAggregator: coda.SyncTableOptions<
  string,
  string,
  coda.ParamDefs,
  typeof GisRestServicesAggregatorSchema,
  coda.SyncExecutionContext
> = {
  name: 'GisRestServicesAggregator',
  description: 'Aggregates and monitors multiple ArcGIS REST services',
  identityName: 'GisRestService',
  schema: GisRestServicesAggregatorSchema,
  formula: {
    name: 'SyncGisRestServices',
    description: 'Syncs ArcGIS REST services data',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'baseUrl',
        description: 'Base URL for the ArcGIS REST services',
      }),
    ],
    execute: async function ([baseUrl], context) {
      const services = await getServices(String(baseUrl), context);
      return {
        result: services.map((service) => ({
          url: service.url,
          name: service.name,
          layers: service.layers || [],
          statistics: {
            totalFeatures: service.totalFeatures,
            lastUpdate: service.lastUpdate,
            updateFrequency: service.updateFrequency,
            maxRecordCount: service.maxRecordCount,
          },
          metadata: {
            description: service.description,
            copyrightText: service.copyrightText,
            credits: service.credits,
            status: service.status,
            lastSync: new Date().toISOString(),
            nextSync: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            tags: service.tags ? service.tags.join(', ') : '',
          },
        })),
      };
    },
  },
};

async function getServices(
  baseUrl: string,
  context: coda.SyncExecutionContext
): Promise<ServiceInfo[]> {
  try {
    const response: any = await context.fetcher.fetch({
      method: 'GET',
      url: coda.withQueryParams(`${baseUrl}/rest/services`, { f: 'json' }),
    });

    return response.body.services || [];
  } catch (error: unknown) {
    console.error('Error fetching services:', error);
    if (error instanceof Error) {
      throw new coda.UserVisibleError(
        `Failed to fetch services: ${error.message}`
      );
    }
    throw new coda.UserVisibleError('Failed to fetch services');
  }
}
