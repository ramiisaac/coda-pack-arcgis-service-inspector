import * as coda from '@codahq/packs-sdk';

export const BorrowerIncomeSchema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    borrowerId: {
      type: coda.ValueType.String,
      description: 'Unique identifier for the borrower',
      required: true,
      mutable: true,
    },
    incomeSources: {
      type: coda.ValueType.Array,
      description: 'List of income sources for the borrower',
      items: coda.makeObjectSchema({
        type: coda.ValueType.Object,
        properties: {
          incomeType: {
            type: coda.ValueType.String,
            description: 'Type of income source',
            required: true,
            codaType: coda.ValueHintType.SelectList,
            options: [
              'Employment',
              'Self-Employment',
              'Retirement',
              'Investments',
              'Rental',
              'Other',
            ],
            mutable: true,
          },
          employerName: {
            type: coda.ValueType.String,
            description: 'Name of the employer (if applicable)',
            mutable: true,
          },
          annualIncome: {
            type: coda.ValueType.Number,
            description: 'Annual income amount',
            required: true,
            mutable: true,
          },
          incomeFrequency: {
            type: coda.ValueType.String,
            description: 'Frequency of income payments',
            required: true,
            codaType: coda.ValueHintType.SelectList,
            options: ['Weekly', 'Bi-Weekly', 'Monthly', 'Yearly'],
            mutable: true,
          },
          startDate: {
            type: coda.ValueType.String,
            description: 'Start date of income source',
            required: true,
            codaType: coda.ValueHintType.Date,
            mutable: true,
          },
          endDate: {
            type: coda.ValueType.String,
            description: 'End date of income source (if applicable)',
            codaType: coda.ValueHintType.Date,
            mutable: true,
          },
        },
      }),
      required: true,
      mutable: true,
    },
  },
  displayProperty: 'borrowerId',
  idProperty: 'borrowerId',
  featuredProperties: ['borrowerId', 'incomeSources'],
  identity: {
    name: 'BorrowerIncome',
  },
});
