import * as coda from '@codahq/packs-sdk';
import {
  buildQueryParams,
  handleArcGISError,
  validateArcGISUrl,
} from '../helpers';
import type {
  ArcGisPortalSelfResponse,
  ArcGisQueryGeometry,
  ArcGisQueryResponse,
} from '../types';

interface ParcelCardAttributes {
  ParcelID?: string | number;
  APN?: string;
  Address?: string;
  Owner?: string;
  OwnerName?: string;
  LandUse?: string;
  UseCode?: string;
  Zoning?: string;
  ZoneCode?: string;
  Acres?: number;
  LotSize?: number;
  LandValue?: number;
  ImprovementValue?: number;
  TotalValue?: number;
  SaleDate?: string | number;
  SalePrice?: number;
  TaxYear?: number;
  TaxAmount?: number;
  YearBuilt?: number;
  SquareFeet?: number;
  Bedrooms?: number;
  Bathrooms?: number;
  Stories?: number;
  Condition?: string;
  [key: string]: unknown;
}

/**
 * Narrow ArcGIS geometry `coordinates` (polymorphic by geometry type) down to
 * the polygon ring-of-rings shape expected by the ParcelCard schema.
 */
function toPolygonCoordinates(value: unknown): number[][][] {
  if (!Array.isArray(value)) {
    return [];
  }
  const rings: number[][][] = [];
  for (const ring of value) {
    if (!Array.isArray(ring)) {
      continue;
    }
    const ringPoints: number[][] = [];
    for (const point of ring) {
      if (
        Array.isArray(point) &&
        point.every((coord) => typeof coord === 'number')
      ) {
        ringPoints.push(point as number[]);
      }
    }
    rings.push(ringPoints);
  }
  return rings;
}

// Helper function to get available providers
async function getProviders(
  context: coda.ExecutionContext,
  search?: string
): Promise<Array<{ name: string; url: string }>> {
  try {
    const response = await context.fetcher.fetch<ArcGisPortalSelfResponse>({
      method: 'GET',
      url: 'https://www.arcgis.com/sharing/rest/portals/self',
      cacheTtlSecs: 300,
    });

    const services = response.body?.services ?? [];
    const providers = services
      .filter(
        (service): service is { name: string; type: string; url: string } =>
          service.type === 'FeatureServer' && typeof service.url === 'string'
      )
      .map((service) => ({
        name: service.name,
        url: service.url,
      }));

    if (search) {
      return providers.filter((provider) =>
        provider.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    return providers;
  } catch {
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
      const response = await context.fetcher.fetch<
        ArcGisQueryResponse<ParcelCardAttributes>
      >({
        method: 'GET',
        url: coda.withQueryParams(`${validatedUrl}/query`, queryParams),
      });

      const features = response.body?.features ?? [];
      if (features.length === 0) {
        throw new coda.UserVisibleError(
          `No parcel found with ParcelID: ${parcelId}`
        );
      }

      const feature = features[0];
      const attrs = feature.attributes;
      const geometry: ArcGisQueryGeometry | undefined = includeGeometry
        ? feature.geometry
        : undefined;

      const result: coda.SchemaType<typeof ParcelCardSchema> = {
        parcelId: String(attrs.ParcelID ?? ''),
        apn: attrs.APN ?? '',
        address: attrs.Address ?? '',
        owner: attrs.Owner ?? attrs.OwnerName ?? '',
        landUse: attrs.LandUse ?? attrs.UseCode ?? '',
        zoning: attrs.Zoning ?? attrs.ZoneCode ?? '',
        acres: attrs.Acres ?? attrs.LotSize ?? 0,
        landValue: attrs.LandValue ?? 0,
        improvementValue: attrs.ImprovementValue ?? 0,
        totalValue: attrs.TotalValue ?? 0,
        lastSaleDate: attrs.SaleDate ? String(attrs.SaleDate) : '',
        lastSalePrice: attrs.SalePrice ?? 0,
        taxInfo: {
          year: attrs.TaxYear ?? 0,
          amount: attrs.TaxAmount ?? 0,
        },
        buildingInfo: {
          yearBuilt: attrs.YearBuilt ?? 0,
          squareFeet: attrs.SquareFeet ?? 0,
          bedrooms: attrs.Bedrooms ?? 0,
          bathrooms: attrs.Bathrooms ?? 0,
          stories: attrs.Stories ?? 0,
          condition: attrs.Condition ?? '',
          improvements: [],
        },
        metadata: {
          lastUpdated: new Date().toISOString(),
          dataSource: provider.split('/').slice(-2, -1)[0] ?? '',
          accuracy: '',
        },
        geometry: geometry
          ? {
              type: geometry.type ?? 'Polygon',
              coordinates: toPolygonCoordinates(geometry.coordinates),
            }
          : undefined,
      };
      return result;
    } catch (error) {
      return handleArcGISError(error);
    }
  },
};
