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
