import * as coda from '@codahq/packs-sdk';
import { handleArcGISError } from '../helpers';
import type { ArcGisLayerSummary, ArcGisServiceInfo } from '../types';

// Schema for the GIS Feature Layers sync table
const GisFeatureLayersSchema = coda.makeObjectSchema({
  properties: {
    id: { type: coda.ValueType.Number },
    name: { type: coda.ValueType.String },
    type: { type: coda.ValueType.String },
    url: {
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.Url,
    },
    geometryType: { type: coda.ValueType.String },
    description: { type: coda.ValueType.String },
    displayField: { type: coda.ValueType.String },
    typeIdField: { type: coda.ValueType.String },
    capabilities: { type: coda.ValueType.String },
    maxRecordCount: { type: coda.ValueType.Number },
    supportedQueryFormats: { type: coda.ValueType.String },
    hasAttachments: { type: coda.ValueType.Boolean },
    hasZ: { type: coda.ValueType.Boolean },
    hasM: { type: coda.ValueType.Boolean },
    extent: {
      type: coda.ValueType.Object,
      properties: {
        xmin: { type: coda.ValueType.Number },
        ymin: { type: coda.ValueType.Number },
        xmax: { type: coda.ValueType.Number },
        ymax: { type: coda.ValueType.Number },
      },
    },
    metadata: {
      type: coda.ValueType.Object,
      properties: {
        lastUpdate: {
          type: coda.ValueType.String,
          codaType: coda.ValueHintType.DateTime,
        },
        totalFeatures: { type: coda.ValueType.Number },
        status: { type: coda.ValueType.Number },
      },
    },
  },
  displayProperty: 'name',
  idProperty: 'id',
  featuredProperties: ['name', 'type', 'geometryType', 'capabilities'],
});

export const GisFeatureLayers = {
  name: 'GisFeatureLayers',
  description: 'Lists all feature layers from an ArcGIS REST service',
  identityName: 'GisFeatureLayer',
  schema: GisFeatureLayersSchema,
  formula: {
    name: 'SyncGisFeatureLayers',
    description: 'Syncs ArcGIS feature layers',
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

        const serviceInfo = response.body;
        if (!serviceInfo?.layers) {
          throw new coda.UserVisibleError('No layers found in this service.');
        }

        // Fetch detailed information for each layer
        const layerPromises = serviceInfo.layers.map(
          async (layer: ArcGisLayerSummary) => {
            const layerUrl = `${serviceInfo.url ?? ''}/${layer.id}`;
            const layerResponse =
              await context.fetcher.fetch<ArcGisServiceInfo>({
                method: 'GET',
                url: coda.withQueryParams(layerUrl, { f: 'json' }),
                cacheTtlSecs: 300,
              });

            const layerInfo: ArcGisServiceInfo = layerResponse.body ?? {};
            return {
              id: layer.id,
              name: layer.name,
              type: layer.type ?? '',
              url: layerUrl,
              geometryType: layerInfo.geometryType || 'Unknown',
              description: layerInfo.description || '',
              displayField: layerInfo.displayField || '',
              typeIdField: layerInfo.typeIdField || '',
              capabilities: layerInfo.capabilities || '',
              maxRecordCount: layerInfo.maxRecordCount || 1000,
              supportedQueryFormats: layerInfo.supportedQueryFormats || '',
              hasAttachments: layerInfo.hasAttachments || false,
              hasZ: layerInfo.hasZ || false,
              hasM: layerInfo.hasM || false,
              extent: layerInfo.extent || {
                xmin: 0,
                ymin: 0,
                xmax: 0,
                ymax: 0,
              },
              metadata: {
                lastUpdate: new Date().toISOString(),
                totalFeatures: layerInfo.totalFeatures || 0,
                status: layerInfo.status || 0,
              },
            };
          }
        );

        const layers = await Promise.all(layerPromises);
        return {
          result: layers,
        };
      } catch (error) {
        return handleArcGISError(error);
      }
    },
  },
};
