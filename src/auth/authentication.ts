import * as coda from '@codahq/packs-sdk';

// Define the GetToken formula
export const GetToken = {
  name: 'GetToken',
  description: 'Gets an access token using the provided credentials',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'clientId',
      description: 'Your ArcGIS client ID',
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'clientSecret',
      description: 'Your ArcGIS client secret',
    }),
  ],
  resultType: coda.ValueType.String,
  execute: async function (
    [clientId, clientSecret]: [string, string],
    context: coda.ExecutionContext
  ) {
    const response = await context.fetcher.fetch({
      method: 'POST',
      url: 'https://www.arcgis.com/sharing/rest/oauth2/token',
      form: {
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: 'client_credentials',
        f: 'json',
      },
    });

    if (response.body.error) {
      throw new coda.UserVisibleError(
        `Authentication failed: ${response.body.error.message}`
      );
    }

    return response.body.access_token;
  },
};

// Define the RefreshToken formula
export const RefreshToken = {
  name: 'RefreshToken',
  description: 'Refreshes an access token using a refresh token',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'refreshToken',
      description: 'Your ArcGIS refresh token',
    }),
  ],
  resultType: coda.ValueType.String,
  execute: async function (
    [refreshToken]: [string],
    context: coda.ExecutionContext
  ) {
    const response = await context.fetcher.fetch({
      method: 'POST',
      url: 'https://www.arcgis.com/sharing/rest/oauth2/token',
      form: {
        refresh_token: refreshToken,
        grant_type: 'refresh_token',
        f: 'json',
      },
    });

    if (response.body.error) {
      throw new coda.UserVisibleError(
        `Token refresh failed: ${response.body.error.message}`
      );
    }

    return response.body.access_token;
  },
};

// Define the ValidateToken formula
export const ValidateToken = {
  name: 'ValidateToken',
  description: 'Validates an access token',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'token',
      description: 'The access token to validate',
    }),
  ],
  resultType: coda.ValueType.Boolean,
  execute: async function ([token]: [string], context: coda.ExecutionContext) {
    try {
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(
          'https://www.arcgis.com/sharing/rest/portals/self',
          {
            f: 'json',
            token: token,
          }
        ),
      });
      return !response.body.error;
    } catch (_error) {
      return false;
    }
  },
};
