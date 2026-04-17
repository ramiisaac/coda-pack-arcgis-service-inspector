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

pack.addNetworkDomain('arcgis.com');
pack.addNetworkDomain('www.arcgis.com');
pack.addNetworkDomain('services.arcgis.com');

pack.addFormula(GetToken as any);
pack.addFormula(RefreshToken as any);
pack.addFormula(ValidateToken as any);

pack.addFormula(LookupParcel as any);
pack.addFormula(LookupParcelByAPN as any);
pack.addFormula(LookupParcelByAddress as any);
pack.addFormula(LookupParcelByOwner as any);

pack.addFormula(ServiceInfo as any);
pack.addFormula(ListLayers as any);
pack.addFormula(QueryFeatures as any);
pack.addFormula(InspectService as any);
pack.addFormula(ValidateServiceUrl as any);
pack.addFormula(GetServiceMetadata as any);

pack.addDynamicSyncTable(GisRestServicesDirectory as any);
pack.addSyncTable(GisRestServicesAggregator as any);
pack.addSyncTable(GisFeatureLayers as any);
pack.addSyncTable(GisFeatureLayerFields as any);
pack.addSyncTable(GisFeatureLayerFeatures as any);

export default pack;
