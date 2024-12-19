import * as coda from '@codahq/packs-sdk';

export const BorrowerSchema = coda.makeObjectSchema({
  type: coda.ValueType.Object,
  properties: {
    borrowerId: {
      type: coda.ValueType.String,
      description: 'Unique identifier for the borrower',
      required: true,
    },
    name: {
      type: coda.ValueType.String,
      description: 'Name of the borrower',
      required: true,
    },
    email: {
      type: coda.ValueType.String,
      description: 'Email address of the borrower',
      required: true,
    },
    phoneNumber: {
      type: coda.ValueType.String,
      description: 'Contact phone number of the borrower',
    },
  },
  displayProperty: 'name',
  idProperty: 'borrowerId',
  featuredProperties: ['borrowerId', 'name', 'email'],
  identity: {
    name: 'Borrower',
  },
});
