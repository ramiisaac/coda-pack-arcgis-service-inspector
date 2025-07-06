import * as coda from '@codahq/packs-sdk';
import { GisFeatureLayerFeatures } from './syncTables/GisFeatureLayerFeatures';
import { GisFeatureLayerFields } from './syncTables/GisFeatureLayerFields';
import { GisFeatureLayers } from './syncTables/GisFeatureLayers';
import { GisRestServicesAggregator } from './syncTables/GisRestServicesAggregator';
import { GisRestServicesDirectory } from './syncTables/GisRestServicesDirectory';

// Initialize the pack
export const pack = coda.newPack();

// // Add authentication
// pack.setUserAuthentication({
//   type: coda.AuthenticationType.Custom,
//   instructionsUrl: 'https://your-instructions-url.com',
//   getConnectionName: async function (
//     connection: any,
//     context: coda.ExecutionContext
//   ) {
//     return 'Your Connection Name';
//   },
//   login: async function (connection, loginRequest, context) {
//     // Implement your login logic here
//   },
// });

// // Add formulas
// pack.addFormula(LookupParcelByAPN);
// pack.addFormula(LookupParcelByAddress);
// pack.addFormula(LookupParcelByOwner);
// pack.addFormula(GetToken);

// // Add sync tables
pack.addDynamicSyncTable(GisRestServicesDirectory);
pack.addSyncTable(GisFeatureLayers);
pack.addSyncTable(GisFeatureLayerFields);
pack.addSyncTable(GisFeatureLayerFeatures);
pack.addSyncTable(GisRestServicesAggregator);

// // Add custom cards
// pack.addCard(ParcelCard);
// pack.addCard(ParcelTaxHistoryCard);
// pack.addCard(SalesHistoryCard);

// // Add custom column formats
// pack.addColumnFormat(
//   'SalesHistory',
//   'SalesHistory',
//   'https://gis\\..*\\.gov/arcgis/rest/services/.*Sales.*'
// );

// TODO: Add placeholders for the following column formats
// Parcel Lookup by APN
// Parcel Lookup by Address
// Parcel Lookup by Parcel ID
// Parcel Lookup by Owner

// Export the pack
export default pack;
