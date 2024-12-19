import * as coda from '@codahq/packs-sdk';

export const authentication = {
  type: coda.AuthenticationType.OAuth2,

  // OAuth2 configuration
  authorizationUrl: 'https://coda.io/oauth/authorize',
  tokenUrl: 'https://coda.io/oauth/token',
  clientId: 'your-client-id',
  clientSecret: 'your-client-secret',
  scopes: ['user:email'],

  // Network configuration
  networkDomains: ['coda.io'],

  // Get connection name
  getConnectionName: async function (
    context: coda.ExecutionContext
  ): Promise<string> {
    return context.invocationLocation?.protocolAndHost || 'Default Connection';
  },

  // No external postConnect needed since data is internal
  postConnect: async function (
    context: coda.ExecutionContext,
    params: Record<string, string>
  ): Promise<Record<string, any>> {
    return {};
  },

  // No external credential validation needed
  validateCredentials: async function (
    context: coda.ExecutionContext
  ): Promise<boolean> {
    return true;
  },

  permissionDescription: 'Access your Coda tables',

  // Basic error handling
  handleError: function (error: Error, context: coda.ExecutionContext): never {
    throw new coda.UserVisibleError(
      'Authentication failed. Please check your credentials.'
    );
  },
};
