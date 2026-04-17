// {root}/src/formulas/LookupParcel.ts

import * as coda from '@codahq/packs-sdk';
import {
  buildQueryParams,
  handleArcGISError,
  validateArcGISUrl,
} from '../helpers';
import type {
  ArcGisPortalSearchResponse,
  ArcGisPortalSelfResponse,
  ArcGisQueryGeometry,
  ArcGisQueryResponse,
} from '../types';

interface ParcelAttributes {
  ParcelID?: string | number;
  APN?: string;
  Address?: string;
  Owner?: string;
  LandValue?: number;
  ImprovementValue?: number;
  TotalValue?: number;
  LandUse?: string;
  Zoning?: string;
  Acres?: number;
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
 * Narrow an ArcGIS geometry `coordinates` value (which may be any of several
 * shapes depending on geometry type) to the polygon ring-of-rings shape
 * expected by the LookupParcel schema. Invalid shapes collapse to [].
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

    const orgId = response.body?.id ?? '';

    const providersResponse =
      await context.fetcher.fetch<ArcGisPortalSearchResponse>({
        method: 'GET',
        url: coda.withQueryParams(
          `https://www.arcgis.com/sharing/rest/search`,
          {
            q: `orgid:${orgId} AND (type:("Feature Service" OR "Map Service"))`,
            f: 'json',
            num: 100,
          }
        ),
        cacheTtlSecs: 300,
      });

    const providers = (providersResponse.body?.results ?? []).map((item) => ({
      name: item.title,
      url: item.url,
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

// Defines the static schema for the LookupParcel formula
const LookupParcelSchema = coda.makeObjectSchema({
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

// Defines the formula to look up a parcel
export const LookupParcel = {
  name: 'LookupParcel',
  description:
    'Looks up a parcel by various attributes and returns comprehensive parcel information',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'query',
      description: 'The search query (e.g., APN, address, or owner name)',
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'provider',
      description: 'The GIS service provider URL',
      autocomplete: async function (
        context: coda.ExecutionContext,
        search: string
      ) {
        const providers = await getProviders(context, search);
        return coda.autocompleteSearchObjects(search, providers, 'name', 'url');
      },
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'searchType',
      description: 'The type of search to perform (APN, Address, or Owner)',
      autocomplete: async function (
        context: coda.ExecutionContext,
        search: string
      ) {
        return coda.autocompleteSearchObjects(
          search,
          ['APN', 'Address', 'Owner'],
          'name',
          'name'
        );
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
  schema: LookupParcelSchema,
  execute: async function (
    [query, provider, searchType, includeGeometry]: [
      string,
      string,
      string,
      boolean,
    ],
    context: coda.ExecutionContext
  ) {
    try {
      const validatedUrl = validateArcGISUrl(provider);

      let whereClause;
      switch (searchType.toLowerCase()) {
        case 'apn':
          whereClause = `APN = '${query}'`;
          break;
        case 'address':
          whereClause = `Address LIKE '%${query}%'`;
          break;
        case 'owner':
          whereClause = `Owner LIKE '%${query}%'`;
          break;
        default:
          throw new coda.UserVisibleError(
            'Invalid search type. Choose from APN, Address, or Owner.'
          );
      }

      const queryParams = buildQueryParams({
        where: whereClause,
        outFields: '*',
        returnGeometry: includeGeometry,
        f: 'json',
      });

      const response = await context.fetcher.fetch<
        ArcGisQueryResponse<ParcelAttributes>
      >({
        method: 'GET',
        url: coda.withQueryParams(`${validatedUrl}/query`, queryParams),
      });

      const features = response.body?.features ?? [];
      if (features.length === 0) {
        throw new coda.UserVisibleError(
          `No parcel found for ${searchType}: ${query}`
        );
      }

      const parcel: ParcelAttributes = features[0].attributes;
      const geometry: ArcGisQueryGeometry | undefined = includeGeometry
        ? features[0].geometry
        : undefined;

      // Format the response according to ParcelSchema
      const result: coda.SchemaType<typeof LookupParcelSchema> = {
        parcelId: String(parcel.ParcelID ?? ''),
        apn: parcel.APN ?? '',
        address: parcel.Address ?? '',
        owner: parcel.Owner ?? '',
        landValue: parcel.LandValue ?? 0,
        improvementValue: parcel.ImprovementValue ?? 0,
        totalValue: parcel.TotalValue ?? 0,
        landUse: parcel.LandUse ?? '',
        zoning: parcel.Zoning ?? '',
        acres: parcel.Acres ?? 0,
        lastSaleDate: parcel.SaleDate ? String(parcel.SaleDate) : '',
        lastSalePrice: parcel.SalePrice ?? 0,
        taxInfo: {
          year: parcel.TaxYear ?? 0,
          amount: parcel.TaxAmount ?? 0,
        },
        buildingInfo: {
          yearBuilt: parcel.YearBuilt ?? 0,
          squareFeet: parcel.SquareFeet ?? 0,
          bedrooms: parcel.Bedrooms ?? 0,
          bathrooms: parcel.Bathrooms ?? 0,
          stories: parcel.Stories ?? 0,
          condition: parcel.Condition ?? '',
          improvements: [],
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
