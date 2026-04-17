import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers';
import type { ArcGisField, ArcGisServiceInfo } from '../types';

// Schema for field domain information
const DomainSchema = coda.makeObjectSchema({
  properties: {
    type: { type: coda.ValueType.String },
    name: { type: coda.ValueType.String },
    description: { type: coda.ValueType.String },
    codedValues: {
      type: coda.ValueType.Array,
      items: coda.makeObjectSchema({
        properties: {
          name: { type: coda.ValueType.String },
          code: { type: coda.ValueType.String },
        },
      }),
    },
    range: {
      type: coda.ValueType.Object,
      properties: {
        min: { type: coda.ValueType.Number },
        max: { type: coda.ValueType.Number },
      },
    },
  },
});

// Schema for the GIS Feature Layer Fields sync table
const GisFeatureLayerFieldsSchema = coda.makeObjectSchema({
  properties: {
    name: { type: coda.ValueType.String },
    alias: { type: coda.ValueType.String },
    type: { type: coda.ValueType.String },
    length: { type: coda.ValueType.Number },
    nullable: { type: coda.ValueType.Boolean },
    editable: { type: coda.ValueType.Boolean },
    required: { type: coda.ValueType.Boolean },
    defaultValue: { type: coda.ValueType.String },
    domain: DomainSchema,
    description: { type: coda.ValueType.String },
    precision: { type: coda.ValueType.Number },
    scale: { type: coda.ValueType.Number },
    metadata: {
      type: coda.ValueType.Object,
      properties: {
        isSystemField: { type: coda.ValueType.Boolean },
        isSearchable: { type: coda.ValueType.Boolean },
        isIndexed: { type: coda.ValueType.Boolean },
        lastUpdate: {
          type: coda.ValueType.String,
          codaType: coda.ValueHintType.DateTime,
        },
      },
    },
  },
  displayProperty: 'name',
  idProperty: 'name',
  featuredProperties: ['name', 'alias', 'type', 'nullable'],
});

export const GisFeatureLayerFields = {
  name: 'GisFeatureLayerFields',
  description: 'Lists all fields from an ArcGIS feature layer',
  identityName: 'GisFeatureLayerField',
  schema: GisFeatureLayerFieldsSchema,
  formula: {
    name: 'SyncGisFeatureLayerFields',
    description: 'Syncs ArcGIS feature layer fields',
    parameters: [] as coda.ParamDefs,
    execute: async function (_params: coda.ParamValues<coda.ParamDefs>, context: coda.SyncExecutionContext) {
      try {
        const response = await context.fetcher.fetch<ArcGisServiceInfo>({
          method: 'GET',
          url: coda.withQueryParams('https://services.arcgis.com/v1/services', {
            f: 'json',
          }),
          cacheTtlSecs: 300,
        });

        const layerInfo = response.body;
        if (!layerInfo?.fields) {
          throw new coda.UserVisibleError('No fields found in this layer.');
        }

        return {
          result: layerInfo.fields.map((field: ArcGisField) => {
            const range = field.domain?.range;
            const normalizedRange = Array.isArray(range)
              ? { min: range[0], max: range[1] }
              : (range ?? { min: 0, max: 0 });
            return {
              name: field.name,
              alias: field.alias || field.name,
              type: field.type,
              length: field.length,
              nullable: field.nullable,
              editable: field.editable,
              required: !field.nullable,
              defaultValue:
                field.defaultValue != null ? String(field.defaultValue) : '',
              domain: field.domain
                ? {
                    type: field.domain.type,
                    name: field.domain.name || '',
                    description: field.domain.description || '',
                    codedValues: field.domain.codedValues || [],
                    range: normalizedRange,
                  }
                : undefined,
              description: field.description || '',
              precision: field.precision,
              scale: field.scale,
              metadata: {
                isSystemField:
                  field.name.startsWith('OBJECTID') || field.name === 'SHAPE',
                isSearchable: field.type === 'esriFieldTypeString',
                isIndexed: field.name === 'OBJECTID' || field.name === 'SHAPE',
                lastUpdate: new Date().toISOString(),
              },
            };
          }),
        };
      } catch (error) {
        return handleArcGISError(error);
      }
    },
  },
};
