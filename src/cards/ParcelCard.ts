import * as coda from '@codahq/packs-sdk';
import {
  buildQueryParams,
  handleArcGISError,
  validateArcGISUrl,
} from '../helpers';

// Helper function to format currency values
function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

// Helper function to format dates
function formatDate(date: string | number): string {
  return new Date(date).toISOString();
}

// Helper function to get available providers
async function getProviders(
  context: coda.ExecutionContext,
  search?: string
): Promise<Array<{ name: string; url: string }>> {
  try {
    const response: any = await context.fetcher.fetch({
      method: 'GET',
      url: 'https://www.arcgis.com/sharing/rest/portals/self',
      cacheTtlSecs: 300,
    });

    const orgId = response.body.id;
    const providers = response.body.services
      .filter((service: { type: string }) => service.type === 'FeatureServer')
      .map((service: { name: string; url: string }) => ({
        name: service.name,
        url: service.url,
      }));

    if (search) {
      return providers.filter((provider: { name: string }) =>
        provider.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    return providers;
  } catch (error: unknown) {
    console.error('Error fetching providers:', error);
    return [];
  }
}

// Schema for the ParcelCard
const ParcelCardSchema = coda.makeObjectSchema({
  properties: {
    parcelId: {
      type: coda.ValueType.String,
      description: 'The unique identifier for the parcel',
    },
    apn: {
      type: coda.ValueType.String,
      description: "The Assessor's Parcel Number",
    },
    address: {
      type: coda.ValueType.String,
      description: 'The street address of the parcel',
    },
    owner: {
      type: coda.ValueType.String,
      description: 'The name of the parcel owner',
    },
    landValue: {
      type: coda.ValueType.Number,
      description: 'The assessed value of the land',
      codaType: coda.ValueHintType.Currency,
    },
    improvementValue: {
      type: coda.ValueType.Number,
      description: 'The assessed value of the improvements on the land',
      codaType: coda.ValueHintType.Currency,
    },
    totalValue: {
      type: coda.ValueType.Number,
      description: 'The total assessed value of the parcel',
      codaType: coda.ValueHintType.Currency,
    },
    landUse: {
      type: coda.ValueType.String,
      description: 'The land use designation of the parcel',
    },
    zoning: {
      type: coda.ValueType.String,
      description: 'The zoning designation of the parcel',
    },
    acres: {
      type: coda.ValueType.Number,
      description: 'The size of the parcel in acres',
    },
    lastSaleDate: {
      type: coda.ValueType.String,
      description: 'The date of the last sale of the parcel',
      codaType: coda.ValueHintType.Date,
    },
    lastSalePrice: {
      type: coda.ValueType.Number,
      description: 'The price of the last sale of the parcel',
      codaType: coda.ValueHintType.Currency,
    },
    taxInfo: {
      type: coda.ValueType.Object,
      description: 'Tax information for the parcel',
      properties: {
        year: {
          type: coda.ValueType.Number,
          description: 'The tax year',
        },
        amount: {
          type: coda.ValueType.Number,
          description: 'The tax amount',
          codaType: coda.ValueHintType.Currency,
        },
      },
    },
    buildingInfo: {
      type: coda.ValueType.Object,
      description: 'Building information for the parcel',
      properties: {
        yearBuilt: {
          type: coda.ValueType.Number,
          description: 'The year the building was built',
        },
        squareFeet: {
          type: coda.ValueType.Number,
          description: 'The square footage of the building',
        },
        bedrooms: {
          type: coda.ValueType.Number,
          description: 'The number of bedrooms in the building',
        },
        bathrooms: {
          type: coda.ValueType.Number,
          description: 'The number of bathrooms in the building',
        },
        stories: {
          type: coda.ValueType.Number,
          description: 'The number of stories in the building',
        },
        condition: {
          type: coda.ValueType.String,
          description: 'The condition of the building',
        },
        improvements: {
          type: coda.ValueType.Array,
          items: {
            type: coda.ValueType.String,
          },
          description: 'A list of improvements made to the building',
        },
      },
    },
    geometry: {
      type: coda.ValueType.Object,
      description: 'The geometry of the parcel',
      properties: {
        type: {
          type: coda.ValueType.String,
          description: 'The type of geometry (e.g., Polygon)',
        },
        coordinates: {
          type: coda.ValueType.Array,
          items: {
            type: coda.ValueType.Array,
            items: {
              type: coda.ValueType.Array,
              items: {
                type: coda.ValueType.Number,
              },
            },
          },
          description: 'The coordinates of the geometry',
        },
      },
    },
    metadata: {
      type: coda.ValueType.Object,
      description: 'Metadata about the parcel data',
      properties: {
        lastUpdated: {
          type: coda.ValueType.String,
          description: 'The date the parcel data was last updated',
          codaType: coda.ValueHintType.DateTime,
        },
        dataSource: {
          type: coda.ValueType.String,
          description: 'The source of the parcel data',
        },
        accuracy: {
          type: coda.ValueType.String,
          description: 'The accuracy of the parcel data',
        },
      },
    },
  },
  displayProperty: 'address',
  idProperty: 'parcelId',
  featuredProperties: [
    'apn',
    'owner',
    'landValue',
    'improvementValue',
    'totalValue',
  ],
});

// Define the ParcelCard formula
export const ParcelCard = {
  name: 'ParcelCard',
  description: 'Get comprehensive information about a parcel',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'parcelId',
      description: 'The unique identifier for the parcel',
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'provider',
      description: 'The GIS service provider URL',
      autocomplete: async function (context, search) {
        const providers = await getProviders(context, search);
        return coda.autocompleteSearchObjects(search, providers, 'name', 'url');
      },
    }),
    coda.makeParameter({
      type: coda.ParameterType.Boolean,
      name: 'includeGeometry',
      description: 'Whether to include geometry information',
      optional: true,
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: ParcelCardSchema,
  execute: async function (
    [parcelId, provider, includeGeometry]: [string, string, boolean],
    context: coda.ExecutionContext
  ) {
    try {
      // Validate the provider URL
      const validatedUrl = validateArcGISUrl(provider);

      // Build the query parameters
      const queryParams = buildQueryParams({
        where: `ParcelID = '${parcelId}'`,
        outFields: '*',
        returnGeometry: includeGeometry,
        f: 'json',
      });

      // Fetch the parcel data
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(`${validatedUrl}/query`, queryParams),
      });

      // Check if any features were found
      if (!response.body.features || response.body.features.length === 0) {
        throw new coda.UserVisibleError(
          `No parcel found with ParcelID: ${parcelId}`
        );
      }

      // Extract the first feature (parcel)
      const feature: any = response.body.features[0];
      const attrs: any = feature.attributes;

      // Map the feature attributes to the ParcelSchema
      return {
        parcelId: attrs.ParcelID || '',
        apn: attrs.APN || '',
        address: attrs.Address || '',
        owner: attrs.Owner || attrs.OwnerName || '',
        landUse: attrs.LandUse || attrs.UseCode || '',
        zoning: attrs.Zoning || attrs.ZoneCode || '',
        acres: attrs.Acres || attrs.LotSize || 0,
        landValue: attrs.LandValue || 0,
        improvementValue: attrs.ImprovementValue || 0,
        totalValue: attrs.TotalValue || 0,
        lastSaleDate: attrs.SaleDate || '',
        lastSalePrice: attrs.SalePrice || 0,
        taxInfo: {
          year: attrs.TaxYear || 0,
          amount: attrs.TaxAmount || 0,
        },
        buildingInfo: {
          yearBuilt: attrs.YearBuilt || 0,
          squareFeet: attrs.SquareFeet || 0,
          bedrooms: attrs.Bedrooms || 0,
          bathrooms: attrs.Bathrooms || 0,
          stories: attrs.Stories || 0,
          condition: attrs.Condition || '',
          improvements: [],
        },
        metadata: {
          lastUpdated: new Date().toISOString(),
          dataSource: provider.split('/').slice(-2, -1)[0] || '',
          accuracy: '',
        },
        geometry: includeGeometry
          ? {
              type: feature.geometry.type || 'Polygon',
              coordinates: feature.geometry.coordinates || [],
            }
          : null,
      } as any;
    } catch (error) {
      return handleArcGISError(error);
    }
  },
};
