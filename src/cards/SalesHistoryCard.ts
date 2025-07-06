import * as coda from '@codahq/packs-sdk';
import { SalesHistorySchema } from '../schemas/SalesHistorySchema';

export const SalesHistoryCard = coda.makeFormula({
  name: 'SalesHistory',
  description: 'Get detailed sales history for a parcel',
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
    }),
  ] as const,
  resultType: coda.ValueType.Object,
  schema: SalesHistorySchema,
  execute: async function ([parcelId, provider], context) {
    return {
      parcelId: parcelId,
      salesHistory: [],
      summary: {},
      metadata: {},
    };
  },
});
