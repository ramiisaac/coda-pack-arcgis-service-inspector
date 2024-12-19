import * as coda from '@codahq/packs-sdk';

export const IncomeSourceSchema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    incomeSourceId: {
      type: coda.ValueType.String,
      description: 'Unique identifier for the income source',
      required: true,
      // Removed 'id: true' here
    },
    borrowerId: {
      type: coda.ValueType.String,
      description: 'Identifier for the associated borrower',
      required: true,
    },
    incomeType: {
      type: coda.ValueType.String,
      description: 'Type of income source',
      required: true,
      codaType: coda.ValueHintType.SelectList,
      options: [
        'Employment',
        'Self-Employment',
        'Investments',
        'Rental',
        'Other',
      ],
    },
    employerName: {
      type: coda.ValueType.String,
      description: 'Name of the employer (if applicable)',
    },
    annualIncome: {
      type: coda.ValueType.Number,
      description: 'Annual income amount',
      required: true,
    },
    incomeFrequency: {
      type: coda.ValueType.String,
      description: 'Frequency of income payments',
      required: true,
      codaType: coda.ValueHintType.SelectList,
      options: ['Weekly', 'Bi-Weekly', 'Monthly', 'Yearly'],
    },
    startDate: {
      type: coda.ValueType.String,
      description: 'Start date of income source',
      required: true,
      codaType: coda.ValueHintType.Date,
    },
    endDate: {
      type: coda.ValueType.String,
      description: 'End date of income source (if applicable)',
      codaType: coda.ValueHintType.Date,
    },
  },
  displayProperty: 'incomeType',
  idProperty: 'incomeSourceId',
  featuredProperties: ['incomeSourceId', 'incomeType', 'annualIncome'],
  identity: {
    name: 'IncomeSource',
  },
});
