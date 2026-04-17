import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, getFieldNames, validateArcGISUrl } from '../helpers';
import type {
  ArcGisPortalSearchResponse,
  ArcGisPortalSelfResponse,
  ArcGisQueryResponse,
} from '../types';
import { errorMessage } from '../types';

interface ParcelLookupAttributes {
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
  [key: string]: unknown;
}

// Define schemas
const LookupParcelByAPNSchema: coda.Schema = coda.makeObjectSchema({
  properties: {
    ParcelID: { type: coda.ValueType.String },
    APN: { type: coda.ValueType.String },
    Address: { type: coda.ValueType.String },
    Owner: { type: coda.ValueType.String },
  },
});

const LookupParcelByAddressSchema = coda.makeObjectSchema({
  properties: {
    ParcelID: { type: coda.ValueType.String },
    APN: { type: coda.ValueType.String },
    Address: { type: coda.ValueType.String },
    Owner: { type: coda.ValueType.String },
  },
});

const LookupParcelByOwnerSchema = coda.makeObjectSchema({
  properties: {
    ParcelID: { type: coda.ValueType.String, required: true },
    APN: { type: coda.ValueType.String, required: true },
    Address: { type: coda.ValueType.String, required: true },
    Owner: { type: coda.ValueType.String, required: true },
    LandValue: { type: coda.ValueType.Number },
    ImprovementValue: { type: coda.ValueType.Number },
    TotalValue: { type: coda.ValueType.Number },
    LandUse: { type: coda.ValueType.String },
    Zoning: { type: coda.ValueType.String },
    Acres: { type: coda.ValueType.Number },
  },
});

// Helper functions

/**
 * Look up a parcel by a specific attribute field. Throws UserVisibleError when
 * no match is found or the fetch fails.
 */
async function lookupParcelByField(
  context: coda.ExecutionContext,
  provider: string,
  fieldName: string,
  fieldValue: string,
  outFields: string[] = ['ParcelID']
): Promise<ParcelLookupAttributes> {
  try {
    const validatedUrl = validateArcGISUrl(provider);

    const queryParams = buildQueryParams({
      where: `${fieldName} = '${fieldValue}'`,
      outFields: outFields.join(','),
      returnGeometry: false,
      resultRecordCount: 1,
    });

    const response = await context.fetcher.fetch<
      ArcGisQueryResponse<ParcelLookupAttributes>
    >({
      method: 'GET',
      url: coda.withQueryParams(`${validatedUrl}/query`, queryParams),
      cacheTtlSecs: 300,
    });

    const features = response.body?.features ?? [];
    if (features.length === 0) {
      throw new coda.UserVisibleError(
        `No parcel found with ${fieldName} = '${fieldValue}'`
      );
    }

    return features[0].attributes;
  } catch (error: unknown) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError(
      `Error looking up parcel: ${errorMessage(error)}`
    );
  }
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

// Autocomplete functions
async function providerAutocomplete(
  context: coda.ExecutionContext,
  search: string
) {
  const providers = await getProviders(context, search);
  return coda.autocompleteSearchObjects(search, providers, 'name', 'url');
}

async function fieldsAutocompleteAPN(
  _context: coda.ExecutionContext,
  search: string
) {
  return getFieldNames(LookupParcelByAPNSchema)
    .filter((field) => field.toLowerCase().includes(search.toLowerCase()))
    .map((field) => ({
      name: field,
      value: field,
      display: field,
    }));
}

async function fieldsAutocompleteAddress(
  _context: coda.ExecutionContext,
  search: string
) {
  return getFieldNames(LookupParcelByAddressSchema)
    .filter((field) => field.toLowerCase().includes(search.toLowerCase()))
    .map((field) => ({
      name: field,
      value: field,
      display: field,
    }));
}

async function fieldsAutocompleteOwner(
  _context: coda.ExecutionContext,
  search: string
) {
  return getFieldNames(LookupParcelByOwnerSchema)
    .filter((field) => field.toLowerCase().includes(search.toLowerCase()))
    .map((field) => ({
      name: field,
      value: field,
      display: field,
    }));
}

// Formula Definitions

export const LookupParcelByAPN = {
  name: 'LookupParcelByAPN',
  description: 'Looks up a parcel by its APN',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'apn',
      description: 'The Assessor Parcel Number',
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'provider',
      description: 'The ArcGIS provider URL',
      autocomplete: providerAutocomplete,
    }),
    coda.makeParameter({
      type: coda.ParameterType.StringArray,
      name: 'fields',
      description: 'Fields to retrieve',
      optional: true,
      autocomplete: fieldsAutocompleteAPN,
    }),
  ] as const,
  resultType: coda.ValueType.Object,
  schema: LookupParcelByAPNSchema,
  execute: async function (
    [apn, provider, fields]: [string, string, string[] | undefined],
    context: coda.ExecutionContext
  ): Promise<ParcelLookupAttributes> {
    try {
      const validatedUrl = validateArcGISUrl(provider);
      const defaultFields = ['ParcelID', 'APN', 'Address', 'Owner'];
      const allFields =
        fields && fields.length > 0
          ? [...new Set([...defaultFields, ...fields])]
          : defaultFields;

      const queryParams = buildQueryParams({
        where: `APN = '${apn}'`,
        outFields: allFields.join(','),
        returnGeometry: false,
        resultRecordCount: 1,
      });

      const response = await context.fetcher.fetch<
        ArcGisQueryResponse<ParcelLookupAttributes>
      >({
        method: 'GET',
        url: coda.withQueryParams(`${validatedUrl}/query`, queryParams),
        cacheTtlSecs: 300,
      });

      const features = response.body?.features ?? [];
      if (features.length === 0) {
        throw new coda.UserVisibleError(`No parcel found with APN: ${apn}`);
      }

      return features[0].attributes;
    } catch (error: unknown) {
      if (error instanceof coda.UserVisibleError) {
        throw error;
      }
      throw new coda.UserVisibleError(
        `Error looking up parcel: ${errorMessage(error)}`
      );
    }
  },
};

export const LookupParcelByAddress = {
  name: 'LookupParcelByAddress',
  description: 'Looks up a parcel by its address',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'address',
      description: 'The street address of the parcel',
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'provider',
      description: 'The GIS service provider URL',
      autocomplete: providerAutocomplete,
    }),
    coda.makeParameter({
      type: coda.ParameterType.StringArray,
      name: 'fields',
      description: 'Additional fields to return (comma-separated)',
      optional: true,
      autocomplete: fieldsAutocompleteAddress,
    }),
  ] as const,
  resultType: coda.ValueType.Object,
  schema: LookupParcelByAddressSchema,
  execute: async function (
    [address, provider, fields]: [string, string, string[] | undefined],
    context: coda.ExecutionContext
  ): Promise<ParcelLookupAttributes> {
    const defaultFields = ['ParcelID', 'APN', 'Address', 'Owner'];
    const allFields =
      fields && fields.length > 0
        ? [...new Set([...defaultFields, ...fields])]
        : defaultFields;
    return lookupParcelByField(
      context,
      provider,
      'Address',
      address,
      allFields
    );
  },
};

export const LookupParcelByOwner = {
  name: 'LookupParcelByOwner',
  description: 'Looks up parcels by owner name',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'owner',
      description: 'The name of the parcel owner',
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'provider',
      description: 'The GIS service provider URL',
      autocomplete: providerAutocomplete,
    }),
    coda.makeParameter({
      type: coda.ParameterType.StringArray,
      name: 'fields',
      description: 'Additional fields to return (comma-separated)',
      optional: true,
      autocomplete: fieldsAutocompleteOwner,
    }),
  ] as const,
  resultType: coda.ValueType.Array,
  items: LookupParcelByOwnerSchema,
  execute: async function (
    [owner, provider, fields]: [string, string, string[] | undefined],
    context: coda.ExecutionContext
  ): Promise<ParcelLookupAttributes[]> {
    try {
      const validatedUrl = validateArcGISUrl(provider);
      const defaultFields = ['ParcelID', 'APN', 'Address', 'Owner'];
      const allFields =
        fields && fields.length > 0
          ? [...new Set([...defaultFields, ...fields])]
          : defaultFields;

      const queryParams = buildQueryParams({
        where: `Owner LIKE '%${owner}%'`,
        outFields: allFields.join(','),
        returnGeometry: false,
        resultRecordCount: 100,
      });

      const response = await context.fetcher.fetch<
        ArcGisQueryResponse<ParcelLookupAttributes>
      >({
        method: 'GET',
        url: coda.withQueryParams(`${validatedUrl}/query`, queryParams),
      });

      const features = response.body?.features ?? [];
      if (features.length === 0) {
        throw new coda.UserVisibleError(`No parcels found for owner: ${owner}`);
      }

      return features.map((feature) => feature.attributes);
    } catch (error: unknown) {
      if (error instanceof coda.UserVisibleError) {
        throw error;
      }
      throw new coda.UserVisibleError(
        `Error looking up parcels: ${errorMessage(error)}`
      );
    }
  },
};
