// {root}/src/schemas/ParcelSchema.ts
import * as coda from '@codahq/packs-sdk';
import {
  makeArraySchema,
  makeBooleanSchema,
  makeNumberSchema,
  makeObjectSchema,
  makeStringSchema,
} from '../helpers';

// Schema for tax-related information
const TaxHistorySchema = makeObjectSchema({
  properties: {
    year: makeNumberSchema({ description: 'Tax year' }),
    amount: makeNumberSchema({
      description: 'Tax amount',
      codaType: coda.ValueHintType.Currency,
    }),
    paid: makeBooleanSchema({ description: 'Whether the tax has been paid' }),
    dueDate: makeStringSchema({
      description: 'Tax due date',
      codaType: coda.ValueHintType.DateTime,
    }),
    exemptions: makeArraySchema({
      type: coda.ValueType.Array,
      items: makeStringSchema({ description: 'Tax exemption' }),
      description: 'List of tax exemptions',
    }),
  },
  displayProperty: 'year',
});

// Schema for sales history
const SaleHistorySchema = makeObjectSchema({
  properties: {
    date: makeStringSchema({
      description: 'Sale date',
      codaType: coda.ValueHintType.DateTime,
    }),
    price: makeNumberSchema({
      description: 'Sale price',
      codaType: coda.ValueHintType.Currency,
    }),
    type: makeStringSchema({
      description: 'Type of sale (e.g., Standard, Foreclosure, etc.)',
    }),
    buyer: makeStringSchema({
      description: 'Name of the buyer',
    }),
    seller: makeStringSchema({
      description: 'Name of the seller',
    }),
    document: makeStringSchema({
      description: 'Document reference number',
    }),
  },
  displayProperty: 'date',
});

// Schema for building information
const BuildingSchema = makeObjectSchema({
  properties: {
    yearBuilt: makeNumberSchema({
      description: 'Year the building was constructed',
    }),
    squareFeet: makeNumberSchema({
      description: 'Total building square footage',
    }),
    bedrooms: makeNumberSchema({
      description: 'Number of bedrooms',
    }),
    bathrooms: makeNumberSchema({
      description: 'Number of bathrooms',
    }),
    stories: makeNumberSchema({
      description: 'Number of stories',
    }),
    condition: makeStringSchema({
      description: 'Building condition',
    }),
    improvements: makeArraySchema({
      type: coda.ValueType.Array,
      items: makeStringSchema({ description: 'Building improvement' }),
      description: 'List of building improvements',
    }),
  },
  displayProperty: 'yearBuilt',
});

// Schema for geometry information
const GeometrySchema = makeObjectSchema({
  properties: {
    type: makeStringSchema({
      description: 'Type of geometry (e.g., Point, Polygon)',
    }),
    coordinates: makeArraySchema({
      type: coda.ValueType.Array,
      items: makeNumberSchema({ description: 'Coordinate value' }),
      description: 'Array of coordinates defining the geometry',
    }),
  },
  displayProperty: 'type',
});

// Main parcel schema
export const ParcelSchema = makeObjectSchema({
  properties: {
    parcelId: makeStringSchema({
      description: 'Unique parcel identifier',
    }),
    apn: makeStringSchema({
      description: "Assessor's Parcel Number",
    }),
    address: makeStringSchema({
      description: 'Property street address',
    }),
    owner: makeStringSchema({
      description: 'Current property owner',
    }),
    landValue: makeNumberSchema({
      description: 'Assessed land value',
      codaType: coda.ValueHintType.Currency,
    }),
    improvementValue: makeNumberSchema({
      description: 'Assessed improvement value',
      codaType: coda.ValueHintType.Currency,
    }),
    totalValue: makeNumberSchema({
      description: 'Total assessed value',
      codaType: coda.ValueHintType.Currency,
    }),
    landUse: makeStringSchema({
      description: 'Current land use designation',
    }),
    zoning: makeStringSchema({
      description: 'Current zoning classification',
    }),
    acres: makeNumberSchema({
      description: 'Property size in acres',
      precision: 2,
    }),
    lastSaleDate: makeStringSchema({
      description: 'Date of most recent sale',
      codaType: coda.ValueHintType.DateTime,
    }),
    lastSalePrice: makeNumberSchema({
      description: 'Price of most recent sale',
      codaType: coda.ValueHintType.Currency,
    }),
    taxInfo: makeObjectSchema({
      properties: {
        year: makeNumberSchema({
          description: 'Current tax year',
        }),
        amount: makeNumberSchema({
          description: "Current year's tax amount",
          codaType: coda.ValueHintType.Currency,
        }),
        history: makeArraySchema({
          type: coda.ValueType.Array,
          items: TaxHistorySchema,
          description: 'Historical tax information',
        }),
      },
      displayProperty: 'year',
    }),
    salesHistory: makeArraySchema({
      type: coda.ValueType.Array,
      items: SaleHistorySchema,
      description: 'Historical sale information',
    }),
    legalDescription: makeStringSchema({
      description: 'Legal property description',
    }),
    subdivision: makeStringSchema({
      description: 'Subdivision name',
    }),
    building: BuildingSchema,
    geometry: GeometrySchema,
    links: makeObjectSchema({
      properties: {
        mapUrl: makeStringSchema({
          description: 'Link to parcel on map viewer',
          codaType: coda.ValueHintType.Url,
        }),
        assessorUrl: makeStringSchema({
          description: "Link to assessor's property page",
          codaType: coda.ValueHintType.Url,
        }),
        documentsUrl: makeStringSchema({
          description: 'Link to property documents',
          codaType: coda.ValueHintType.Url,
        }),
      },
      displayProperty: 'mapUrl',
    }),
    metadata: makeObjectSchema({
      properties: {
        lastUpdated: makeStringSchema({
          description: 'Last data update timestamp',
          codaType: coda.ValueHintType.DateTime,
        }),
        dataSource: makeStringSchema({
          description: 'Source of the parcel data',
        }),
        accuracy: makeStringSchema({
          description: 'Data accuracy level',
        }),
      },
      displayProperty: 'lastUpdated',
    }),
  },
  displayProperty: 'address',
  titleProperty: 'address',
  subtitleProperties: ['apn', 'owner'],
  snippetProperty: 'legalDescription',
  featuredProperties: ['parcelId', 'apn', 'address', 'owner', 'totalValue'],
  idProperty: 'parcelId',
  description: 'Comprehensive information about a parcel of land',
});
