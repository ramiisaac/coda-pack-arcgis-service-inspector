import * as coda from '@codahq/packs-sdk';

export function makeArraySchema(
  items: coda.Schema,
  options: Partial<coda.ArraySchema> = {}
): coda.ArraySchema {
  return {
    type: coda.ValueType.Array,
    items,
    ...options,
  };
}

export function makeStringSchema(
  options: Partial<coda.StringSchema> = {}
): coda.StringSchema {
  return {
    type: coda.ValueType.String,
    ...options,
  };
}

export function makeNumberSchema(
  options: Partial<coda.NumberSchema> = {}
): coda.NumberSchema {
  return {
    type: coda.ValueType.Number,
    codaType: undefined,
    ...options,
  } as coda.NumberSchema;
}

export function makeBooleanSchema(
  options: Partial<coda.BooleanSchema> = {}
): coda.BooleanSchema {
  return {
    type: coda.ValueType.Boolean,
    ...options,
  };
}

export function makeObjectSchema(
  options: Partial<coda.ObjectSchema<any, any>> & {
    properties: coda.ObjectSchemaProperties<any>;
  }
): coda.ObjectSchema<any, any> {
  return {
    type: coda.ValueType.Object,
    ...options,
  };
}

// Helper function to format dates consistently
export function formatDate(date: Date | string | number): string {
  const d = new Date(date);
  return d.toISOString();
}

// Helper function to handle ArcGIS errors
export function handleArcGISError(error: any): never {
  if (error.response?.body?.error) {
    const arcgisError = error.response.body.error;
    throw new coda.UserVisibleError(
      `ArcGIS Error ${arcgisError.code}: ${arcgisError.message}`
    );
  }
  throw new coda.UserVisibleError(`Error: ${error.message}`);
}

// Helper function to build ArcGIS query parameters
export function buildQueryParams(
  params: Record<string, any>
): Record<string, string> {
  const queryParams: Record<string, string> = {
    f: 'json',
  };

  for (const [key, value] of Object.entries(params)) {
    if (value != null) {
      if (Array.isArray(value)) {
        queryParams[key] = value.join(',');
      } else if (typeof value === 'object') {
        queryParams[key] = JSON.stringify(value);
      } else {
        queryParams[key] = String(value);
      }
    }
  }

  return queryParams;
}

// Helper function to validate URLs
export function validateArcGISUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes('arcgis.com')) {
      throw new coda.UserVisibleError('URL must be from arcgis.com domain');
    }
    return url;
  } catch (error) {
    throw new coda.UserVisibleError('Invalid URL format');
  }
}

// Helper function to handle pagination
export async function fetchAllPages(
  context: coda.ExecutionContext,
  url: string,
  params: Record<string, any> = {},
  maxResults: number = 1000
): Promise<any[]> {
  const results: any[] = [];
  let resultOffset = 0;
  const resultRecordCount = Math.min(100, maxResults);

  while (true) {
    const queryParams = buildQueryParams({
      ...params,
      resultOffset,
      resultRecordCount,
    });

    const response = await context.fetcher.fetch({
      method: 'GET',
      url: coda.withQueryParams(url, queryParams),
    });

    const features = response.body.features || [];
    results.push(...features);

    if (features.length < resultRecordCount || results.length >= maxResults) {
      break;
    }

    resultOffset += resultRecordCount;
  }

  return results.slice(0, maxResults);
}

// Helper function to extract field names from a schema
export function getFieldNames(schema: coda.Schema): string[] {
  if (schema.type !== coda.ValueType.Object || !schema.properties) {
    return [];
  }

  return Object.keys(schema.properties);
}

// Helper function to validate field names against a schema
export function validateFields(
  fields: string[],
  schema: coda.Schema
): string[] {
  const validFields = getFieldNames(schema);
  const invalidFields = fields.filter((field) => !validFields.includes(field));

  if (invalidFields.length > 0) {
    throw new coda.UserVisibleError(
      `Invalid fields: ${invalidFields.join(', ')}`
    );
  }

  return fields;
}
