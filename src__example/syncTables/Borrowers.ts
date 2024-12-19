import * as coda from '@codahq/packs-sdk';
import { BorrowerSchema } from '../schemas/BorrowerSchema';

// Define the type for a borrower
type BorrowerRow = {
  borrowerId: string;
  name: string;
  email: string;
  phoneNumber?: string;
};

// In-memory storage for borrower records
const borrowerRecords: BorrowerRow[] = [];

/**
 * Initializes borrower records with sample data if empty.
 */
function initializeBorrowers(): void {
  if (borrowerRecords.length === 0) {
    for (let i = 0; i < 100; i++) {
      const borrowerId = `BOR-${(i + 1).toString().padStart(3, '0')}`;
      borrowerRecords.push({
        borrowerId,
        name: `Borrower ${i + 1}`,
        email: `borrower${i + 1}@example.com`,
        phoneNumber: `555-010${(i % 10).toString().padStart(2, '0')}`,
      });
    }
  }
}

// Export sync table options directly
export const BorrowersSyncTable = {
  name: 'Borrowers',
  description: 'Syncs borrower information',
  identityName: 'Borrower',
  schema: BorrowerSchema,
  formula: {
    name: 'SyncBorrowers',
    description: 'Syncs borrower data',
    parameters: [] as const,
    execute: async function ([], context: coda.SyncExecutionContext) {
      initializeBorrowers();
      return {
        result: borrowerRecords,
      };
    },
  },
  // Add the 'mutate' property to make the table editable
  mutate: {
    create: async function (values: BorrowerRow) {
      if (borrowerRecords.find((row) => row.borrowerId === values.borrowerId)) {
        throw new coda.UserVisibleError('Borrower ID must be unique.');
      }
      borrowerRecords.push(values);
      return values;
    },
    update: async function (existingRowId: string, values: Partial<BorrowerRow>) {
      const index = borrowerRecords.findIndex(
        (row) => row.borrowerId === existingRowId
      );
      if (index === -1) {
        throw new coda.UserVisibleError('Borrower not found.');
      }
      borrowerRecords[index] = { ...borrowerRecords[index], ...values };
      return borrowerRecords[index];
    },
    delete: async function (existingRowId: string) {
      const index = borrowerRecords.findIndex(
        (row) => row.borrowerId === existingRowId
      );
      if (index === -1) {
        throw new coda.UserVisibleError('Borrower not found.');
      }
      borrowerRecords.splice(index, 1);
    },
  },
};

export function setUserMutationFunctions(pack: coda.PackDefinitionBuilder) {
  pack.addFormula({
      resultType: coda.ValueType.Object,
      name: 'AddBorrower',
      description: 'Adds a new borrower',
      parameters: [
        coda.makeParameter({
          type: coda.ParameterType.String,
          name: 'borrower',
          description: 'The borrower to add',
        }),
      ],
      execute: async function ([borrowerJson]) {
        const newRow = JSON.parse(borrowerJson) as BorrowerRow;
        if (borrowerRecords.find((row) => row.borrowerId === newRow.borrowerId)) {
          throw new coda.UserVisibleError('Borrower ID must be unique.');
        }
        borrowerRecords.push(newRow);
        return newRow;
      },
      schema: BorrowerSchema,
    })
    .addFormula({
      resultType: coda.ValueType.Object,
      name: 'UpdateBorrower',
      description: 'Updates an existing borrower',
      parameters: [
        coda.makeParameter({
          type: coda.ParameterType.String,
          name: 'borrowerId',
          description: 'The borrower to update',
        }),
        coda.makeParameter({
          type: coda.ParameterType.String,
          name: 'updates',
          description: 'The updates to apply',
        }),
      ],
      execute: async function (params, context: coda.ExecutionContext) {
        const [borrowerId, updates] = params as [string, Partial<BorrowerRow>];
        const index = borrowerRecords.findIndex(
          (row) => row.borrowerId === borrowerId
        );
        if (index === -1) {
          throw new coda.UserVisibleError('Borrower not found.');
        }
        borrowerRecords[index] = { ...borrowerRecords[index], ...updates };
        return borrowerRecords[index];
      },
      schema: BorrowerSchema,
    })
    .addFormula({
      resultType: coda.ValueType.Boolean,
      name: 'DeleteBorrower',
      description: 'Deletes a borrower',
      parameters: [
        coda.makeParameter({
          type: coda.ParameterType.String,
          name: 'borrowerId',
          description: 'The borrower to delete',
        }),
      ],
      execute: async function (
        [borrowerId]: [string],
        context: coda.ExecutionContext
      ): Promise<boolean> {
        const index = borrowerRecords.findIndex(
          (row) => row.borrowerId === borrowerId
        );
        if (index === -1) {
          throw new coda.UserVisibleError('Borrower not found.');
        }
        borrowerRecords.splice(index, 1);
        return true;
      },
    });
}
