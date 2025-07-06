import * as coda from '@codahq/packs-sdk';

// Schema for sale transaction details
const SaleTransactionSchema = coda.makeObjectSchema({
  properties: {
    date: {
      type: coda.ValueType.String,
      description: 'Sale date',
      codaType: coda.ValueHintType.DateTime,
    },
    price: {
      type: coda.ValueType.Number,
      description: 'Sale price',
      codaType: coda.ValueHintType.Currency,
    },
    type: {
      type: coda.ValueType.String,
      description: 'Type of sale',
      codaType: coda.ValueHintType.SelectList,
      options: ['Standard', 'Foreclosure', 'Short Sale', 'Tax Sale', 'Other'],
    },
    buyer: {
      type: coda.ValueType.String,
      description: 'Name of buyer',
    },
    seller: {
      type: coda.ValueType.String,
      description: 'Name of seller',
    },
    deedType: {
      type: coda.ValueType.String,
      description: 'Type of deed',
    },
    deedNumber: {
      type: coda.ValueType.String,
      description: 'Deed reference number',
    },
    instrument: {
      type: coda.ValueType.String,
      description: 'Legal instrument used',
    },
    verified: {
      type: coda.ValueType.Boolean,
      description: 'Whether the sale is verified',
    },
    remarks: {
      type: coda.ValueType.String,
      description: 'Additional remarks about the sale',
    },
  },
  displayProperty: 'date',
  featuredProperties: ['date', 'price', 'type'],
});

// Schema for market value history
const MarketValueSchema = coda.makeObjectSchema({
  properties: {
    year: {
      type: coda.ValueType.Number,
      description: 'Assessment year',
    },
    marketValue: {
      type: coda.ValueType.Number,
      description: 'Market value',
      codaType: coda.ValueHintType.Currency,
    },
    assessedValue: {
      type: coda.ValueType.Number,
      description: 'Assessed value',
      codaType: coda.ValueHintType.Currency,
    },
    changePercent: {
      type: coda.ValueType.Number,
      description: 'Percentage change from previous year',
      codaType: coda.ValueHintType.Percent,
    },
  },
  displayProperty: 'year',
});

export const SalesHistorySchema = coda.makeObjectSchema({
  properties: {
    parcelId: {
      type: coda.ValueType.String,
      description: 'Parcel identifier',
    },
    salesHistory: {
      type: coda.ValueType.Array,
      items: SaleTransactionSchema,
      description: 'History of sales transactions',
    },
    marketValueHistory: {
      type: coda.ValueType.Array,
      items: MarketValueSchema,
      description: 'History of market values',
    },
    summary: {
      type: coda.ValueType.Object,
      properties: {
        lastSaleDate: {
          type: coda.ValueType.String,
          description: 'Date of most recent sale',
          codaType: coda.ValueHintType.DateTime,
        },
        lastSalePrice: {
          type: coda.ValueType.Number,
          description: 'Price of most recent sale',
          codaType: coda.ValueHintType.Currency,
        },
        averageSalePrice: {
          type: coda.ValueType.Number,
          description: 'Average sale price',
          codaType: coda.ValueHintType.Currency,
        },
        totalTransactions: {
          type: coda.ValueType.Number,
          description: 'Total number of sales transactions',
        },
        currentMarketValue: {
          type: coda.ValueType.Number,
          description: 'Current market value',
          codaType: coda.ValueHintType.Currency,
        },
        valueChangeLastYear: {
          type: coda.ValueType.Number,
          description: 'Value change from previous year',
          codaType: coda.ValueHintType.Percent,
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
          description: 'Description of the sales history',
        },
      },
    },
  },
  displayProperty: 'parcelId',
  titleProperty: 'parcelId',
  subtitleProperties: ['summary.lastSalePrice', 'summary.currentMarketValue'],
  snippetProperty: 'metadata.description',
  featuredProperties: [
    'parcelId',
    'summary.lastSalePrice',
    'summary.currentMarketValue',
  ],
  idProperty: 'parcelId',
});
