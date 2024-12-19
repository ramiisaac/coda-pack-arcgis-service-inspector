import * as coda from '@codahq/packs-sdk';
import {
  BorrowersSyncTable,
  setUserMutationFunctions as setBorrowerMutations,
} from './syncTables/Borrowers';
import {
  IncomeSourcesSyncTable,
  setUserMutationFunctions as setIncomeSourceMutations,
} from './syncTables/IncomeSources';

// Create a new Pack instance
export const pack = coda.newPack();

// Register sync tables by passing options directly
pack.addSyncTable({
  ...BorrowersSyncTable,
  formula: {
    ...BorrowersSyncTable.formula,
    parameters: [] as coda.ParamDefs,
  }
});
pack.addSyncTable({
  ...IncomeSourcesSyncTable,
  formula: {
    ...IncomeSourcesSyncTable.formula,
    parameters: [] as coda.ParamDefs,
  }
});

// Register mutations
setBorrowerMutations(pack);
setIncomeSourceMutations(pack);

