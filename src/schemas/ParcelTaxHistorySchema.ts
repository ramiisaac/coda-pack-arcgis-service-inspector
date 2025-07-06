import * as coda from '@codahq/packs-sdk';

// Schema for tax payment details
const TaxPaymentSchema = coda.makeObjectSchema({
  properties: {
    date: {
      type: coda.ValueType.String,
      description: 'Payment date',
      codaType: coda.ValueHintType.DateTime,
    },
    amount: {
      type: coda.ValueType.Number,
      description: 'Payment amount',
      codaType: coda.ValueHintType.Currency,
    },
    method: {
      type: coda.ValueType.String,
      description: 'Payment Method',
      codaType: coda.ValueHintType.SelectList,
      options: ['Cash', 'Check', 'Credit Card', 'Online', 'Other'],
    },
    status: {
      type: coda.ValueType.String,
      description: 'Payment Status',
      codaType: coda.ValueHintType.SelectList,
      options: ['Paid', 'Pending', 'Cancelled', 'Refunded'],
    },
  },
  displayProperty: 'date',
});

// Schema for tax year details
const TaxYearSchema = coda.makeObjectSchema({
  properties: {
    year: {
      type: coda.ValueType.Number,
      description: 'Tax year',
    },
    assessedValue: {
      type: coda.ValueType.Number,
      description: 'Total assessed value',
      codaType: coda.ValueHintType.Currency,
    },
    taxableValue: {
      type: coda.ValueType.Number,
      description: 'Taxable value after exemptions',
      codaType: coda.ValueHintType.Currency,
    },
    millageRate: {
      type: coda.ValueType.Number,
      description: 'Millage rate',
    },
    totalTax: {
      type: coda.ValueType.Number,
      description: 'Total tax amount',
      codaType: coda.ValueHintType.Currency,
    },
    payments: {
      type: coda.ValueType.Array,
      items: TaxPaymentSchema,
      description: 'Tax payments made',
    },
    dueDate: {
      type: coda.ValueType.String,
      description: 'Tax due date',
      codaType: coda.ValueHintType.Date,
    },
    status: {
      type: coda.ValueType.String,
      description: 'Payment Status',
      codaType: coda.ValueHintType.SelectList,
      options: ['Paid', 'Due', 'Overdue', 'Delinquent'],
    },
    balance: {
      type: coda.ValueType.Number,
      description: 'Remaining balance',
      codaType: coda.ValueHintType.Currency,
    },
  },
  displayProperty: 'year',
});

export const ParcelTaxHistorySchema = coda.makeObjectSchema({
  properties: {
    parcelId: {
      type: coda.ValueType.String,
      description: 'Parcel identifier',
    },
    taxYears: {
      type: coda.ValueType.Array,
      items: TaxYearSchema,
      description: 'Tax history by year',
    },
    summary: {
      type: coda.ValueType.Object,
      properties: {
        totalPaid: {
          type: coda.ValueType.Number,
          description: 'Total amount paid across all years',
          codaType: coda.ValueHintType.Currency,
        },
        averageAnnualTax: {
          type: coda.ValueType.Number,
          description: 'Average annual tax amount',
          codaType: coda.ValueHintType.Currency,
        },
        currentBalance: {
          type: coda.ValueType.Number,
          description: 'Current outstanding balance',
          codaType: coda.ValueHintType.Currency,
        },
        lastPaymentDate: {
          type: coda.ValueType.String,
          description: 'Date of last payment',
          codaType: coda.ValueHintType.DateTime,
        },
        lastPaymentAmount: {
          type: coda.ValueType.Number,
          description: 'Amount of last payment',
          codaType: coda.ValueHintType.Currency,
        },
      },
    },
    metadata: {
      type: coda.ValueType.Object,
      properties: {
        lastUpdated: {
          type: coda.ValueType.String,
          description: 'Last data update timestamp',
          codaType: coda.ValueHintType.DateTime,
        },
        source: {
          type: coda.ValueType.String,
          description: 'Data source',
        },
        description: {
          type: coda.ValueType.String,
          description: 'Description of the tax history',
        },
      },
    },
  },
  displayProperty: 'parcelId',
  titleProperty: 'parcelId',
  subtitleProperties: ['summary.totalPaid', 'summary.currentBalance'],
  snippetProperty: 'metadata.description',
  featuredProperties: [
    'parcelId',
    'summary.totalPaid',
    'summary.currentBalance',
  ],
  idProperty: 'parcelId',
});
