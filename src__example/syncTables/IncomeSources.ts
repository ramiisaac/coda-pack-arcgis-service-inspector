// import * as coda from '@codahq/packs-sdk';
// import seedrandom from 'seedrandom';
// import { IncomeSourceSchema } from '../schemas/IncomeSourceSchema';

// // Define the type for an income source
// type IncomeSourceRow = {
//   incomeSourceId: string;
//   borrowerId: string;
//   incomeType: string;
//   employerName?: string;
//   annualIncome: number;
//   incomeFrequency: string;
//   startDate: string;
//   endDate?: string;
// };

// // In-memory storage for income source records
// const incomeSourceRecords: IncomeSourceRow[] = [];

// // Helper function to generate random income sources
// function generateIncomeSource(
//   borrowerId: string,
//   sourceIndex: number
// ): IncomeSourceRow {
//   const seed = parseInt(borrowerId.replace('BOR-', ''), 10) * 1000 + sourceIndex;
//   const rng = seedrandom(seed.toString());
//   const incomeTypes = [
//     'Employment',
//     'Self-Employment',
//     'Investments',
//     'Rental',
//     'Other',
//   ];
//   const frequencies = ['Weekly', 'Bi-Weekly', 'Monthly', 'Yearly'];
//   const employers = [
//     'TechCorp International',
//     'Global Finance Group',
//     'Innovative Solutions LLC',
//     'Premier Industries Inc',
//     'Metropolitan Services',
//     'Apex Consulting',
//     'Reliable Properties',
//     'Strategic Investments',
//   ];

//   const startDate = randomDate(
//     new Date(2020, 0, 1),
//     new Date(2023, 0, 1),
//     seed
//   );
//   const hasEndDate = rng() > 0.7;
//   const incomeType = incomeTypes[Math.floor(rng() * incomeTypes.length)];
//   const baseIncome = Math.floor(rng() * 120000) + 40000; // Base between 40k-160k

//   // Adjust income based on type
//   let annualIncome = baseIncome;
//   switch (incomeType) {
//     case 'Employment':
//       annualIncome = Math.round(baseIncome * 1.1); // 10% premium for employment
//       break;
//     case 'Self-Employment':
//       annualIncome = Math.round(baseIncome * 1.2); // 20% premium for self-employment
//       break;
//     case 'Investments':
//       annualIncome = Math.round(baseIncome * 0.8); // 20% less for investments
//       break;
//     case 'Rental':
//       annualIncome = Math.round(baseIncome * 0.9); // 10% less for rental
//       break;
//     default:
//       break;
//   }

//   return {
//     incomeSourceId: `INC-${seed.toString().padStart(5, '0')}`,
//     borrowerId,
//     incomeType,
//     employerName:
//       incomeType === 'Employment'
//         ? employers[Math.floor(rng() * employers.length)]
//         : undefined,
//     annualIncome,
//     incomeFrequency: frequencies[Math.floor(rng() * frequencies.length)],
//     startDate,
//     endDate: hasEndDate
//       ? randomDate(new Date(startDate), new Date(2024, 0, 1), seed + 1000)
//       : undefined,
//   };
// }

// // Helper function to generate random dates within a range
// function randomDate(start: Date, end: Date, seed: number): string {
//   const rng = seedrandom(seed.toString());
//   return new Date(start.getTime() + rng() * (end.getTime() - start.getTime()))
//     .toISOString()
//     .split('T')[0];
// }

// // Initialize with sample data if empty
// function initializeIncomeSources() {
//   if (incomeSourceRecords.length === 0) {
//     for (let i = 0; i < 100; i++) {
//       const borrowerId = `BOR-${(i + 1).toString().padStart(3, '0')}`;
//       const numIncomeSources = Math.floor(seedrandom(borrowerId)() * 3) + 1; // 1-3 income sources per borrower
//       for (let j = 0; j < numIncomeSources; j++) {
//         incomeSourceRecords.push(generateIncomeSource(borrowerId, j));
//       }
//     }
//   }
// }

// // Export sync table options directly
// export const IncomeSourcesSyncTable = {
//   name: 'IncomeSources',
//   description: 'Syncs income sources for borrowers',
//   identityName: 'IncomeSource',
//   schema: IncomeSourceSchema,
//   formula: {
//     name: 'SyncIncomeSources',
//     description: 'Syncs income source data',
//     parameters: [] as const,
//     execute: async function ([], context: coda.SyncExecutionContext) {
//       initializeIncomeSources();
//       return {
//         result: incomeSourceRecords,
//       };
//     },
//   },
//   // Add the 'mutate' property to make the table editable
//   mutate: {
//     create: async function (values: IncomeSourceRow) {
//       if (
//         incomeSourceRecords.find(
//           (row) => row.incomeSourceId === values.incomeSourceId
//         )
//       ) {
//         throw new coda.UserVisibleError('Income Source ID must be unique.');
//       }
//       incomeSourceRecords.push(values);
//       return values;
//     },
//     update: async function (
//       existingRowId: string,
//       values: Partial<IncomeSourceRow>
//     ) {
//       const index = incomeSourceRecords.findIndex(
//         (row) => row.incomeSourceId === existingRowId
//       );
//       if (index === -1) {
//         throw new coda.UserVisibleError('Income Source not found.');
//       }
//       incomeSourceRecords[index] = {
//         ...incomeSourceRecords[index],
//         ...values,
//       };
//       return incomeSourceRecords[index];
//     },
//     delete: async function (existingRowId: string) {
//       const index = incomeSourceRecords.findIndex(
//         (row) => row.incomeSourceId === existingRowId
//       );
//       if (index === -1) {
//         throw new coda.UserVisibleError('Income Source not found.');
//       }
//       incomeSourceRecords.splice(index, 1);
//     },
//   },
// };

// export function setUserMutationFunctions(pack: coda.PackDefinitionBuilder) {
//   pack.addFormula({
//       resultType: coda.ValueType.Object,
//       name: 'AddIncomeSource',
//       description: 'Adds a new income source',
//       parameters: [
//         coda.makeParameter({
//           type: coda.ParameterType.String,
//           name: 'incomeSource',
//           description: 'The income source to add',
//         }),
//       ],
//       execute: async function ([incomeSourceJson]) {
//         const newRow = JSON.parse(incomeSourceJson) as IncomeSourceRow;
//         if (incomeSourceRecords.find((row) => row.incomeSourceId === newRow.incomeSourceId)) {
//           throw new coda.UserVisibleError('Income Source ID must be unique.');
//         }
//         incomeSourceRecords.push(newRow);
//         return newRow;
//       },
//       schema: IncomeSourceSchema,
//     })
//     .addFormula({
//       resultType: coda.ValueType.Object,
//       name: 'UpdateIncomeSource',
//       description: 'Updates an existing income source',
//       parameters: [
//         coda.makeParameter({
//           type: coda.ParameterType.String,
//           name: 'incomeSourceId',
//           description: 'The income source to update',
//         }),
//         coda.makeParameter({
//           type: coda.ParameterType.String,
//           name: 'updates',
//           description: 'The updates to apply',
//         }),
//       ],
//       execute: async function (
//         params,
//         context: coda.ExecutionContext
//       ) {
//         const [incomeSourceId, updates] = params as [
//           string,
//           Partial<IncomeSourceRow>
//         ];
//         const index = incomeSourceRecords.findIndex(
//           (row) => row.incomeSourceId === incomeSourceId
//         );
//         if (index === -1) {
//           throw new coda.UserVisibleError('Income Source not found.');
//         }
//         incomeSourceRecords[index] = {
//           ...incomeSourceRecords[index],
//           ...updates,
//         };
//         return incomeSourceRecords[index];
//       },
//       schema: IncomeSourceSchema,
//     })
//     .addFormula({
//       resultType: coda.ValueType.Boolean,
//       name: 'DeleteIncomeSource',
//       description: 'Deletes an income source',
//       parameters: [
//         coda.makeParameter({
//           type: coda.ParameterType.String,
//           name: 'incomeSourceId',
//           description: 'The income source to delete',
//         }),
//       ],
//       execute: async function (
//         [incomeSourceId]: [string],
//         context: coda.ExecutionContext
//       ): Promise<boolean> {
//         const index = incomeSourceRecords.findIndex(
//           (row) => row.incomeSourceId === incomeSourceId
//         );
//         if (index === -1) {
//           throw new coda.UserVisibleError('Income Source not found.');
//         }
//         incomeSourceRecords.splice(index, 1);
//         return true;
//       },
//     });
// }