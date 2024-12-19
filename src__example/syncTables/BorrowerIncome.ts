import * as coda from '@codahq/packs-sdk';
import seedrandom from 'seedrandom';
import { BorrowerIncomeSchema } from '../schemas/BorrowerIncomeSchema';

function randomDate(start: Date, end: Date, seed: number): string {
  const rng = seedrandom(seed.toString());
  return new Date(start.getTime() + rng() * (end.getTime() - start.getTime()))
    .toISOString()
    .split('T')[0];
}

function generateIncomeSource(borrowerId: string, sourceIndex: number) {
  const seed =
    parseInt(borrowerId.replace('BOR-', ''), 10) * 1000 + sourceIndex;
  const rng = seedrandom(seed.toString());
  const incomeTypes = [
    'Employment',
    'Self-Employment',
    'Investments',
    'Rental',
    'Other',
  ];
  const frequencies = ['Weekly', 'Bi-Weekly', 'Monthly', 'Yearly'];
  const employers = [
    'TechCorp International',
    'Global Finance Group',
    'Innovative Solutions LLC',
    'Premier Industries Inc',
    'Metropolitan Services',
    'Apex Consulting',
    'Reliable Properties',
    'Strategic Investments',
  ];

  const startDate = randomDate(
    new Date(2020, 0, 1),
    new Date(2023, 0, 1),
    seed
  );
  const hasEndDate = rng() > 0.7;
  const incomeType = incomeTypes[Math.floor(rng() * incomeTypes.length)];
  const baseIncome = Math.floor(rng() * 120000) + 40000; // Base between 40k-160k

  // Adjust income based on type
  let annualIncome = baseIncome;
  switch (incomeType) {
    case 'Employment':
      annualIncome = Math.round(baseIncome * 1.1); // 10% premium for employment
      break;
    case 'Self-Employment':
      annualIncome = Math.round(baseIncome * 1.2); // 20% premium for self-employment
      break;
    case 'Investments':
      annualIncome = Math.round(baseIncome * 0.8); // 20% less for investments
      break;
    case 'Rental':
      annualIncome = Math.round(baseIncome * 0.9); // 10% less for rental
      break;
    default:
      break;
  }

  return {
    incomeType,
    employerName:
      incomeType === 'Employment'
        ? employers[Math.floor(rng() * employers.length)]
        : undefined,
    annualIncome,
    incomeFrequency: frequencies[Math.floor(rng() * frequencies.length)],
    startDate,
    endDate: hasEndDate
      ? randomDate(new Date(startDate), new Date(), seed + 1)
      : undefined,
  };
}

// Define the type for each row in the sync table
type BorrowerIncomeRow = {
  borrowerId: string;
  incomeSources: Array<{
    incomeType: string;
    employerName?: string;
    annualIncome: number;
    incomeFrequency: string;
    startDate: string;
    endDate?: string;
  }>;
};

// In-memory storage for borrower income records
const borrowerIncomeRecords: BorrowerIncomeRow[] = [];

/**
 * Initializes borrower income records with sample data if empty.
 */
function initializeRecords(): void {
  if (borrowerIncomeRecords.length === 0) {
    for (let i = 0; i < 100; i++) {
      const borrowerId = `BOR-${(i + 1).toString().padStart(3, '0')}`;
      const seed = parseInt(borrowerId.replace('BOR-', ''), 10);
      const rng = seedrandom(seed.toString());
      const numIncomeSources = Math.floor(rng() * 3) + 1; // 1-3 income sources per borrower
      const incomeSources = [];
      for (let j = 0; j < numIncomeSources; j++) {
        incomeSources.push(generateIncomeSource(borrowerId, j));
      }
      borrowerIncomeRecords.push({
        borrowerId,
        incomeSources,
      });
    }
  }
}

// Define the type for the sync table
type BorrowerIncomeSyncTableType = coda.SyncTableOptions<
  string,
  string,
  coda.ParamDefs,
  typeof BorrowerIncomeSchema,
  coda.SyncExecutionContext
> & {
  getSchema?: () => typeof BorrowerIncomeSchema;
  mutate: {
    create: (
      newRow: BorrowerIncomeRow,
      context: coda.ExecutionContext
    ) => Promise<void>;
    update: (
      existingRow: BorrowerIncomeRow,
      updates: Partial<BorrowerIncomeRow>,
      context: coda.ExecutionContext
    ) => Promise<void>;
    delete: (
      existingRow: BorrowerIncomeRow,
      context: coda.ExecutionContext
    ) => Promise<void>;
  };
};

// Export the sync table definition
export const BorrowerIncomeSyncTable: BorrowerIncomeSyncTableType = {
  name: 'BorrowerIncome',
  description:
    'Sample borrower income data with multiple income sources per borrower',
  identityName: 'BorrowerIncome',
  schema: BorrowerIncomeSchema,
  formula: {
    name: 'SyncBorrowerIncome',
    description: 'Syncs sample borrower income data',
    parameters: [],
    execute: async function (params: any[], context: coda.ExecutionContext) {
      initializeRecords();
      return {
        result: borrowerIncomeRecords,
      };
    },
  },
  getSchema: () => BorrowerIncomeSchema,
  // Add mutators to make the table editable
  mutate: {
    create: async function (
      newRow: BorrowerIncomeRow,
      context: coda.ExecutionContext
    ): Promise<void> {
      // Validate the newRow against the schema
      borrowerIncomeRecords.push(newRow);
    },
    update: async function (
      existingRow: BorrowerIncomeRow,
      updates: Partial<BorrowerIncomeRow>,
      context: coda.ExecutionContext
    ): Promise<void> {
      const index = borrowerIncomeRecords.findIndex(
        (row) => row.borrowerId === existingRow.borrowerId
      );
      if (index === -1) {
        throw new coda.UserVisibleError('Row not found.');
      }
      borrowerIncomeRecords[index] = {
        ...borrowerIncomeRecords[index],
        ...updates,
      };
    },
    delete: async function (
      existingRow: BorrowerIncomeRow,
      context: coda.ExecutionContext
    ): Promise<void> {
      const index = borrowerIncomeRecords.findIndex(
        (row) => row.borrowerId === existingRow.borrowerId
      );
      if (index === -1) {
        throw new coda.UserVisibleError('Row not found.');
      }
      borrowerIncomeRecords.splice(index, 1);
    },
  },
};
