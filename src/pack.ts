import * as coda from '@codahq/packs-sdk';
import { authentication } from "./auth/authentication";
import { GisRestServicesAggregatorTable } from "./syncTables/GisRestServicesAggregator";
import { GisRestServicesDirectorySyncTable } from "./syncTables/GisRestServicesDirectory";

export const pack = coda.newPack();

pack.addNetworkDomain("arcgis.com");

pack.setUserAuthentication(authentication);

pack.addDynamicSyncTable(GisRestServicesDirectorySyncTable);
pack.addSyncTable(GisRestServicesAggregatorTable);
// pack.addFormula(ParcelCard);
