// {root}/src/syncTables/GisRestServicesDirectory.ts

import * as coda from '@codahq/packs-sdk';
import type {
  ArcGisPortalSelfResponse,
  ArcGisServicesDirectoryEntry,
  ArcGisServicesDirectoryResponse,
  ServiceInfo,
} from '../types';
import { errorMessage } from '../types';

export const GisRestServicesDirectorySchema = coda.makeObjectSchema({
  properties: {
    name: { type: coda.ValueType.String },
    type: { type: coda.ValueType.String },
    url: {
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.Url,
    },
    description: { type: coda.ValueType.String },
    capabilities: { type: coda.ValueType.String },
    maxRecordCount: { type: coda.ValueType.Number },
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
    },
  },
  displayProperty: 'name',
  idProperty: 'url',
  featuredProperties: ['name', 'type', 'capabilities'],
});

export const GisRestServicesDirectory = {
  name: 'GisRestServicesDirectory',
  description: 'Lists all available ArcGIS REST services',
  identityName: 'GisRestService',
  getSchema: coda.makeMetadataFormula(async function () {
    return GisRestServicesDirectorySchema;
  }),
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
    execute: async function (
      params: [string],
      context: coda.SyncExecutionContext
    ) {
      const [baseUrl] = params;
      if (!baseUrl || typeof baseUrl !== 'string') {
        throw new coda.UserVisibleError(
          'Base URL is required and must be a string'
        );
      }
      const services = await getServices(baseUrl, context);
      return {
        result: services,
      };
    },
  },
  listDynamicUrls: async function (context: coda.ExecutionContext) {
    const response = await context.fetcher.fetch<ArcGisPortalSelfResponse>({
      method: 'GET',
      url: 'https://www.arcgis.com/sharing/rest/portals/self',
      cacheTtlSecs: 300,
    });

    const services: ArcGisServicesDirectoryEntry[] =
      response.body?.services ?? [];
    return services
      .filter(
        (service): service is ArcGisServicesDirectoryEntry & { url: string } =>
          typeof service.url === 'string' && service.url.length > 0
      )
      .map((service) => ({
        name: service.name,
        value: service.url,
      }));
  },
  getName: coda.makeMetadataFormula(async function () {
    return 'ArcGIS Services';
  }),
  getDisplayUrl: coda.makeMetadataFormula(async function (
    context: coda.SyncExecutionContext
  ) {
    if (!context.sync?.dynamicUrl) {
      return '';
    }
    return context.sync.dynamicUrl;
  }),
};

async function getServices(
  baseUrl: string,
  context: coda.SyncExecutionContext
): Promise<ServiceInfo[]> {
  try {
    const response =
      await context.fetcher.fetch<ArcGisServicesDirectoryResponse>({
        method: 'GET',
        url: coda.withQueryParams(`${baseUrl}/rest/services`, { f: 'json' }),
      });

    const entries: ArcGisServicesDirectoryEntry[] =
      response.body?.services ?? [];
    return entries.map((entry) => ({
      name: entry.name,
      type: entry.type,
      url: entry.url ?? `${baseUrl}/rest/services/${entry.name}/${entry.type}`,
    }));
  } catch (error: unknown) {
    throw new coda.UserVisibleError(
      `Failed to fetch services: ${errorMessage(error)}`
    );
  }
}
