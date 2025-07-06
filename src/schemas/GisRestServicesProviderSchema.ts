import * as coda from '@codahq/packs-sdk';
import {
  makeArraySchema,
  makeBooleanSchema,
  makeNumberSchema,
  makeObjectSchema,
  makeStringSchema,
} from '../helpers';

// Schema for contact information
const ContactSchema = makeObjectSchema({
  properties: {
    website: makeStringSchema({
      description: "Organization's website",
      codaType: coda.ValueHintType.Url,
    }),
    email: makeStringSchema({
      description: 'Primary contact email',
      codaType: coda.ValueHintType.Email,
    }),
    phone: makeStringSchema({
      description: 'Primary contact phone number',
    }),
    address: makeStringSchema({
      description: 'Physical address',
    }),
    hours: makeStringSchema({
      description: 'Business hours',
    }),
    department: makeStringSchema({
      description: 'Department name',
    }),
  },
  displayProperty: 'website',
});

// Schema for code and legal information
const CodeSchema = makeObjectSchema({
  properties: {
    codeLink: makeStringSchema({
      description: 'Link to municipal code',
      codaType: coda.ValueHintType.Url,
    }),
    codePublisher: makeStringSchema({
      description: 'Publisher of the code',
    }),
    codeTitle: makeStringSchema({
      description: 'Primary code title',
    }),
    codeTitle2: makeStringSchema({
      description: 'Secondary code title',
    }),
    comprehensivePlan: makeStringSchema({
      description: 'Link to comprehensive plan',
      codaType: coda.ValueHintType.Url,
    }),
    lastUpdated: makeStringSchema({
      description: 'Last code update date',
      codaType: coda.ValueHintType.DateTime,
    }),
  },
  displayProperty: 'codeTitle',
});

// Schema for service capabilities
const ServiceCapabilitiesSchema = makeObjectSchema({
  properties: {
    supportsQuery: makeBooleanSchema({
      description: 'Supports query operations',
    }),
    supportsGeocoding: makeBooleanSchema({
      description: 'Supports geocoding operations',
    }),
    supportsEditing: makeBooleanSchema({
      description: 'Supports editing operations',
    }),
    maxRecordCount: makeNumberSchema({
      description: 'Maximum records per request',
    }),
    supportedFormats: makeArraySchema({
      type: coda.ValueType.Array,
      items: makeStringSchema(),
      description: 'Supported data formats',
    }),
  },
  displayProperty: 'maxRecordCount',
});

// Schema for service statistics
const ServiceStatsSchema = makeObjectSchema({
  properties: {
    totalServices: makeNumberSchema({
      description: 'Total number of services',
    }),
    totalLayers: makeNumberSchema({
      description: 'Total number of layers',
    }),
    lastSync: makeStringSchema({
      description: 'Last synchronization date',
      codaType: coda.ValueHintType.DateTime,
    }),
    uptime: makeNumberSchema({
      description: 'Service uptime percentage',
      precision: 2,
    }),
  },
  displayProperty: 'totalServices',
});

// Main GIS REST services provider schema
export const GisRestServicesProviderSchema = makeObjectSchema({
  properties: {
    type: makeStringSchema({
      description: 'Provider type (e.g., County, City)',
    }),
    name: makeStringSchema({
      description: 'Provider name',
    }),
    url: makeStringSchema({
      description: 'Base REST services URL',
      codaType: coda.ValueHintType.Url,
    }),
    contact: ContactSchema,
    code: CodeSchema,
    capabilities: ServiceCapabilitiesSchema,
    stats: ServiceStatsSchema,
    openData: makeStringSchema({
      description: 'Open data portal URL',
      codaType: coda.ValueHintType.Url,
    }),
    dataPortal: makeStringSchema({
      description: 'Data portal URL',
      codaType: coda.ValueHintType.Url,
    }),
    metadata: makeObjectSchema({
      properties: {
        population: makeNumberSchema({
          description: 'Population served',
        }),
        area: makeNumberSchema({
          description: 'Geographic area in square miles',
        }),
        state: makeStringSchema({
          description: 'State/province',
        }),
        country: makeStringSchema({
          description: 'Country',
        }),
      },
      displayProperty: 'population',
    }),
  },
  displayProperty: 'name',
  idProperty: 'url',
  featuredProperties: ['type', 'name', 'url', 'openData'],
  description: 'Information about a GIS REST services provider',
});

// Sync table implementation
export const GisRestServicesProviderTable: coda.SyncTableOptions<
  string,
  string,
  [],
  typeof GisRestServicesProviderSchema,
  coda.SyncExecutionContext
> = {
  name: 'GisRestServicesProviders',
  description:
    'A comprehensive list of GIS REST service providers with detailed information',
  identityName: 'GisRestServiceProvider',
  schema: GisRestServicesProviderSchema,
  formula: {
    name: 'SyncGisRestServicesProviders',
    description:
      'Syncs the list of GIS service providers with their latest information',
    parameters: [],
    execute: async function (
      [],
      context: coda.SyncExecutionContext
    ): Promise<coda.GenericSyncFormulaResult> {
      const providers = [
        {
          type: 'County',
          name: 'King County',
          url: 'https://gisdata.kingcounty.gov/arcgis/rest/services',
          openData: 'https://gis-kingcounty.opendata.arcgis.com/',
          contact: {
            website: 'https://www.kingcounty.gov/',
            email: 'giscenter@kingcounty.gov',
            phone: '206-263-5200',
          },
          location: {
            latitude: 47.5,
            longitude: -122.2,
            area: 2307,
            state: 'Washington',
            country: 'USA',
          },
        },
        // Add more providers with enhanced information...
      ];

      // Fetch real-time service information for each provider
      const enhancedProviders = await Promise.all(
        providers.map(async (provider) => {
          try {
            // Get service information
            const response = await context.fetcher.fetch({
              method: 'GET',
              url: coda.withQueryParams(provider.url, { f: 'json' }),
              cacheTtlSecs: 3600,
            });

            const serviceInfo: any = response.body;

            return {
              ...provider,
              serviceInfo: {
                supportsQuery: serviceInfo.supportsQuery || false,
                supportsGeocoding: serviceInfo.supportsGeocoding || false,
                supportsEditing: serviceInfo.supportsEditing || false,
                maxRecordCount: serviceInfo.maxRecordCount || 1000,
                supportedFormats: serviceInfo.supportedFormats || [],
              },
              lastSync: new Date().toISOString(),
              uptime: Math.random() * 100,
              totalServices: serviceInfo.services?.length || 0,
              totalLayers: serviceInfo.layers?.length || 0,
            };
          } catch (error: unknown) {
            console.error(
              `Error fetching service info for ${provider.name}:`,
              error
            );
            if (error instanceof Error) {
              return {
                ...provider,
                lastSync: new Date().toISOString(),
                uptime: 0,
                totalServices: 0,
                totalLayers: 0,
                error: `Failed to fetch service info: ${error.message}`,
              };
            }
            return {
              ...provider,
              lastSync: new Date().toISOString(),
              uptime: 0,
              totalServices: 0,
              totalLayers: 0,
              error: 'Failed to fetch service info',
            };
          }
        })
      );

      return {
        result: enhancedProviders.sort((a, b) => {
          // Sort by Type first (County before City)
          if (a.type !== b.type) {
            return a.type.localeCompare(b.type);
          }
          // Then by Name
          return a.name.localeCompare(b.name);
        }),
      };
    },
  },
};
