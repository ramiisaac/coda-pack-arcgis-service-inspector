import * as coda from '@codahq/packs-sdk';
import { buildQueryParams, handleArcGISError } from '../helpers';

// Schema for feature geometry
const GeometrySchema = coda.makeObjectSchema({
  properties: {
    type: { type: coda.ValueType.String },
    coordinates: {
      type: coda.ValueType.Array,
      items: {
        type: coda.ValueType.Array,
        items: { type: coda.ValueType.Number },
      },
    },
    spatialReference: {
      type: coda.ValueType.Object,
      properties: {
        wkid: { type: coda.ValueType.Number },
        latestWkid: { type: coda.ValueType.Number },
      },
    },
  },
});

// Schema for feature attachments
const AttachmentSchema = coda.makeObjectSchema({
  properties: {
    id: { type: coda.ValueType.Number },
    name: { type: coda.ValueType.String },
    contentType: { type: coda.ValueType.String },
    size: { type: coda.ValueType.Number },
    url: {
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.Url,
    },
  },
});

// Schema for the GIS Feature Layer Features sync table
const GisFeatureLayerFeaturesSchema = coda.makeObjectSchema({
  properties: {
    objectId: { type: coda.ValueType.Number },
    globalId: { type: coda.ValueType.String },
    attributes: {
      type: coda.ValueType.Object,
      properties: {}, // Will be populated dynamically based on layer fields
    },
    geometry: GeometrySchema,
    attachments: {
      type: coda.ValueType.Array,
      items: AttachmentSchema,
    },
    metadata: {
      type: coda.ValueType.Object,
      properties: {
        lastUpdate: {
          type: coda.ValueType.String,
          codaType: coda.ValueHintType.DateTime,
        },
        editor: { type: coda.ValueType.String },
        editDate: {
          type: coda.ValueType.String,
          codaType: coda.ValueHintType.DateTime,
        },
        creationDate: {
          type: coda.ValueType.String,
          codaType: coda.ValueHintType.DateTime,
        },
      },
    },
  },
  displayProperty: 'objectId',
  idProperty: 'objectId',
  featuredProperties: ['objectId', 'globalId'],
});

export const GisFeatureLayerFeatures = {
  name: 'GisFeatureLayerFeatures',
  description: 'Lists all features from an ArcGIS feature layer',
  identityName: 'GisFeatureLayerFeature',
  schema: GisFeatureLayerFeaturesSchema,
  formula: {
    name: 'SyncGisFeatureLayerFeatures',
    description: 'Syncs ArcGIS feature layer features',
    parameters: [] as coda.ParamDefs,
    execute: async function ([], context: coda.SyncExecutionContext) {
      try {
        const response = await context.fetcher.fetch({
          method: 'GET',
          url: coda.withQueryParams('https://services.arcgis.com/v1/services', {
            f: 'json',
          }),
          cacheTtlSecs: 300,
        });

        const layerInfo = response.body;
        if (!layerInfo.fields) {
          throw new coda.UserVisibleError('Invalid layer: no fields defined.');
        }

        // Query features
        const queryParams = buildQueryParams({
          where: '1=1',
          outFields: '*',
          returnGeometry: true,
          outSR: 4326, // WGS84
          f: 'json',
        });

        const featuresResponse = await context.fetcher.fetch({
          method: 'GET',
          url: coda.withQueryParams(`${layerInfo.url}/query`, queryParams),
        });

        const features = featuresResponse.body.features || [];

        // Return features without attachments
        return {
          result: features.map((feature: any) => ({
            objectId: feature.attributes.OBJECTID,
            globalId: feature.attributes.GlobalID,
            attributes: feature.attributes,
            geometry: feature.geometry,
            attachments: [],
            metadata: {
              lastUpdate: new Date().toISOString(),
              editor: feature.attributes.Editor || '',
              editDate: feature.attributes.EditDate
                ? new Date(feature.attributes.EditDate).toISOString()
                : '',
              creationDate: feature.attributes.CreationDate
                ? new Date(feature.attributes.CreationDate).toISOString()
                : '',
            },
          })),
        };
      } catch (error) {
        return handleArcGISError(error);
      }
    },
  },
};
