import * as coda from '@codahq/packs-sdk';
import { GetToken, RefreshToken, ValidateToken } from './auth/authentication';
import { LookupParcel } from './formulas/LookupParcel';
import {
  LookupParcelByAPN,
  LookupParcelByAddress,
  LookupParcelByOwner,
} from './formulas/Lookups';
import {
  GetServiceMetadata,
  InspectService,
  ListLayers,
  QueryFeatures,
  ServiceInfo,
  ValidateServiceUrl,
} from './formulas/Utilities';
import { GisFeatureLayerFeatures } from './syncTables/GisFeatureLayerFeatures';
import { GisFeatureLayerFields } from './syncTables/GisFeatureLayerFields';
import { GisFeatureLayers } from './syncTables/GisFeatureLayers';
import { GisRestServicesAggregator } from './syncTables/GisRestServicesAggregator';
import { GisRestServicesDirectory } from './syncTables/GisRestServicesDirectory';

export const pack = coda.newPack();

type FormulaInput = Parameters<typeof pack.addFormula>[0];
type SyncTableInput = Parameters<typeof pack.addSyncTable>[0];
type DynamicSyncTableInput = Parameters<typeof pack.addDynamicSyncTable>[0];

pack.addNetworkDomain('arcgis.com');
pack.addNetworkDomain('www.arcgis.com');
pack.addNetworkDomain('services.arcgis.com');

pack.addFormula(GetToken as unknown as FormulaInput);
pack.addFormula(RefreshToken as unknown as FormulaInput);
pack.addFormula(ValidateToken as unknown as FormulaInput);

pack.addFormula(LookupParcel as unknown as FormulaInput);
pack.addFormula(LookupParcelByAPN as unknown as FormulaInput);
pack.addFormula(LookupParcelByAddress as unknown as FormulaInput);
pack.addFormula(LookupParcelByOwner as unknown as FormulaInput);

pack.addFormula(ServiceInfo as unknown as FormulaInput);
pack.addFormula(ListLayers as unknown as FormulaInput);
pack.addFormula(QueryFeatures as unknown as FormulaInput);
pack.addFormula(InspectService as unknown as FormulaInput);
pack.addFormula(ValidateServiceUrl as unknown as FormulaInput);
pack.addFormula(GetServiceMetadata as unknown as FormulaInput);

pack.addDynamicSyncTable(
  GisRestServicesDirectory as unknown as DynamicSyncTableInput
);
pack.addSyncTable(GisRestServicesAggregator as unknown as SyncTableInput);
pack.addSyncTable(GisFeatureLayers as unknown as SyncTableInput);
pack.addSyncTable(GisFeatureLayerFields as unknown as SyncTableInput);
pack.addSyncTable(GisFeatureLayerFeatures as unknown as SyncTableInput);

export default pack;
