import * as coda from '@codahq/packs-sdk';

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
