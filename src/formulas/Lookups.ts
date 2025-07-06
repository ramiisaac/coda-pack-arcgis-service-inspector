import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, getFieldNames, validateArcGISUrl } from '../helpers';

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
    ParcelID: { type: coda.ValueType.String },
    APN: { type: coda.ValueType.String },
    Address: { type: coda.ValueType.String },
    Owner: { type: coda.ValueType.String },
    LandValue: { type: coda.ValueType.Number },
    ImprovementValue: { type: coda.ValueType.Number },
    TotalValue: { type: coda.ValueType.Number },
    LandUse: { type: coda.ValueType.String },
    Zoning: { type: coda.ValueType.String },
    Acres: { type: coda.ValueType.Number },
  },
  required: ['ParcelID', 'APN', 'Address', 'Owner'],
});

// Helper functions

type ParamValues<T extends readonly coda.ParamDef<any>[]> = {
  [K in keyof T]: T[K] extends coda.ParamDef<infer V> ? V : never;
};

// Helper function to look up a parcel by a specific field with enhanced error handling and caching
async function lookupParcelByField(
  context: coda.ExecutionContext,
  provider: string,
  fieldName: string,
  fieldValue: string,
  outFields: string[] = ['ParcelID']
): Promise<Record<string, any>> {
  try {
    // Validate the provider URL
    const validatedUrl = validateArcGISUrl(provider);

    // Build the query parameters
    const queryParams = buildQueryParams({
      where: `${fieldName} = '${fieldValue}'`,
      outFields: outFields.join(','),
      returnGeometry: false,
      resultRecordCount: 1,
    });

    // Fetch the data with caching enabled
    const response: any = await context.fetcher.fetch({
      method: 'GET',
      url: coda.withQueryParams(`${validatedUrl}/query`, queryParams),
      cacheTtlSecs: 300, // Cache for 5 minutes
    });

    // Check if any features were found
    if (!response.body.features || response.body.features.length === 0) {
      throw new coda.UserVisibleError(
        `No parcel found with ${fieldName} = '${fieldValue}'`
      );
    }

    // Return all requested fields
    return response.body.features[0].attributes;
  } catch (error: unknown) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    if (error instanceof Error) {
      throw new coda.UserVisibleError(
        `Error looking up parcel: ${error.message}`
      );
    }
    throw new coda.UserVisibleError('Error looking up parcel');
  }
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

    const providersResponse: any = await context.fetcher.fetch({
      method: 'GET',
      url: coda.withQueryParams(`https://www.arcgis.com/sharing/rest/search`, {
        q: `orgid:${orgId} AND (type:(\"Feature Service\" OR \"Map Service\"))`,
        f: 'json',
        num: 100,
      }),
      cacheTtlSecs: 300,
    });

    const providers = (providersResponse.body.results || []).map(
      (item: { title: string; url: string }) => ({
        name: item.title,
        url: item.url,
      })
    );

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

// Autocomplete functions
async function providerAutocomplete(
  context: coda.ExecutionContext,
  search: string
) {
  const providers = await getProviders(context, search);
  return coda.autocompleteSearchObjects(search, providers, 'name', 'url');
}

async function fieldsAutocompleteAPN(
  context: coda.ExecutionContext,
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
  context: coda.ExecutionContext,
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
  context: coda.ExecutionContext,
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

export const LookupParcelByAPN = coda.makeFormula({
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
  ): Promise<Record<string, any>> {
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

      const response: any = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(`${validatedUrl}/query`, queryParams),
        cacheTtlSecs: 300,
      });

      if (!response.body.features || response.body.features.length === 0) {
        throw new coda.UserVisibleError(`No parcel found with APN: ${apn}`);
      }

      return response.body.features[0].attributes as Record<string, any>;
    } catch (error: unknown) {
      if (error instanceof coda.UserVisibleError) {
        throw error;
      }
      if (error instanceof Error) {
        throw new coda.UserVisibleError(
          `Error looking up parcel: ${error.message}`
        );
      }
      throw new coda.UserVisibleError('Error looking up parcel');
    }
  },
});

export const LookupParcelByAddress = coda.makeFormula({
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
  ): Promise<Record<string, any>> {
    const defaultFields = ['ParcelID', 'APN', 'Address', 'Owner'];
    const allFields =
      fields && fields.length > 0
        ? [...new Set([...defaultFields, ...fields])]
        : defaultFields;
    return (await lookupParcelByField(
      context,
      provider,
      'Address',
      address,
      allFields
    )) as Record<string, any>;
  },
});

export const LookupParcelByOwner = coda.makeFormula({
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
  ): Promise<Record<string, any>[]> {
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

      const response: any = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(`${validatedUrl}/query`, queryParams),
      });

      if (!response.body.features || response.body.features.length === 0) {
        throw new coda.UserVisibleError(`No parcels found for owner: ${owner}`);
      }

      return response.body.features.map(
        (feature: any) => feature.attributes
      ) as Record<string, any>[];
    } catch (error: unknown) {
      if (error instanceof coda.UserVisibleError) {
        throw error;
      }
      if (error instanceof Error) {
        throw new coda.UserVisibleError(
          `Error looking up parcels: ${error.message}`
        );
      }
      throw new coda.UserVisibleError('Error looking up parcels');
    }
  },
});
