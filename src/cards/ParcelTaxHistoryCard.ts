import * as coda from '@codahq/packs-sdk';
import { ParcelTaxHistorySchema } from '../schemas/ParcelTaxHistorySchema';

export const ParcelTaxHistoryCard = coda.makeFormula({
  name: 'ParcelTaxHistory',
  description: 'Get detailed tax history for a parcel',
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
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'years',
      description: 'Number of years of history to retrieve',
      optional: true,
      suggestedValue: 5,
    }),
  ] as const,
  resultType: coda.ValueType.Object,
  schema: ParcelTaxHistorySchema,
  execute: async function ([parcelId, _provider, _years = 5], context) {
    return {
      parcelId: parcelId,
      taxYears: [],
      summary: {},
      metadata: {},
    };
  },
});
