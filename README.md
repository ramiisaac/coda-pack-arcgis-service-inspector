# ArcGIS Service Inspector

ArcGIS Service Inspector is a Coda pack for advanced introspection of ArcGIS REST Services Directories. It exposes service inspection, layer/field listing, parcel lookups (by APN, address, or owner), token utilities, and several sync tables for browsing services, layers, fields, and features.

## Overview

- Purpose: Inspect ArcGIS REST services and pull parcel/feature data into Coda for analysis.
- Inputs: ArcGIS REST URLs, layer URLs, parcel queries (APN, address, owner), and optional ArcGIS OAuth client credentials for token formulas.
- Outputs: Service metadata objects, layer and field lists, parcel records (with optional geometry), and feature rows for sync tables.
- Audience: Coda makers and analysts working with public or organizational ArcGIS services who need a richer surface than basic feature queries.

## Requirements

- A Coda account with permission to install Packs.
- Reachable ArcGIS REST Services Directory URLs (`https://services.arcgis.com/...`, `https://www.arcgis.com/...`, or another `arcgis.com` host). The pack declares `arcgis.com`, `www.arcgis.com`, and `services.arcgis.com` as network domains.
- For the token formulas: an ArcGIS Online or Enterprise OAuth application with a client ID and client secret.
- Familiarity with parcel data conventions in your target service (APN format, address normalization, owner-name spelling).

## Installation

1. Install **ArcGIS Service Inspector** in your Coda doc from the Pack Gallery or by uploading this repository's build.
2. No connected account is required for the directory/parcel/utility formulas; they call public ArcGIS endpoints directly.
3. To use `GetToken` / `RefreshToken` / `ValidateToken`, supply the OAuth client ID, client secret, refresh token, or access token as formula parameters at call time.
4. Add any of the sync tables (`GisRestServicesDirectory`, `GisRestServicesAggregator`, `GisFeatureLayers`, `GisFeatureLayerFields`, `GisFeatureLayerFeatures`) and provide the relevant base URL or layer URL.

## Authentication

No pack-level authentication is configured. ArcGIS OAuth flows are exposed as explicit formulas (`GetToken`, `RefreshToken`, `ValidateToken`) that take credentials as parameters; the resulting access token is returned as a string the maker can pass into other formulas or store in a Coda value. There are no Coda-managed credentials to enter in a connection prompt.

## Formulas

| Name                    | Type    | Description                                                                                          | Inputs                                                                                                       | Returns                                                           |
| ----------------------- | ------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| `GetToken`              | Formula | Exchanges ArcGIS OAuth client credentials for an access token.                                       | `clientId`, `clientSecret`                                                                                   | Access token string                                               |
| `RefreshToken`          | Formula | Refreshes an ArcGIS access token using a refresh token.                                              | `refreshToken`                                                                                               | New access token string                                           |
| `ValidateToken`         | Formula | Validates that an ArcGIS access token is still active.                                               | `token`                                                                                                      | Boolean                                                           |
| `LookupParcel`          | Formula | Looks up a parcel by free-form query (APN / address / owner) and returns a structured record.        | `query`, `provider`, `searchType`, `includeGeometry`                                                         | Parcel object (assessed values, building info, optional geometry) |
| `LookupParcelByAPN`     | Formula | Looks up a parcel by its Assessor Parcel Number on a given provider.                                 | `apn`, `provider`, optional `fields`                                                                         | Parcel object                                                     |
| `LookupParcelByAddress` | Formula | Looks up a parcel by street address on a given provider.                                             | `address`, `provider`, optional `fields`                                                                     | Parcel object                                                     |
| `LookupParcelByOwner`   | Formula | Looks up parcels matching an owner name on a given provider.                                         | `owner`, `provider`, optional `fields`                                                                       | Array of parcel objects                                           |
| `ServiceInfo`           | Formula | Returns comprehensive information about an ArcGIS REST service.                                      | `url`                                                                                                        | Service info object (name, description, layers, capabilities)     |
| `ListLayers`            | Formula | Lists all layers exposed by an ArcGIS REST service.                                                  | `url`                                                                                                        | Array of layer descriptor objects                                 |
| `QueryFeatures`         | Formula | Queries features from a feature layer with `WHERE`, field selection, geometry, ordering, and paging. | `url`, optional `where`, `outFields`, `returnGeometry`, `orderByFields`, `resultOffset`, `resultRecordCount` | Array of feature objects                                          |
| `InspectService`        | Formula | Inspects a service or layer and returns a unified diagnostic object.                                 | `url`                                                                                                        | Inspection result object                                          |
| `ValidateServiceUrl`    | Formula | Validates that a URL points at a reachable ArcGIS REST service.                                      | `url`                                                                                                        | Validation result object                                          |
| `GetServiceMetadata`    | Formula | Retrieves detailed metadata about an ArcGIS REST service.                                            | `url`                                                                                                        | Metadata object                                                   |

## Tables

### `GisRestServicesDirectory` (dynamic sync table)

Dynamic sync table that lists every service available under a given ArcGIS REST Services Directory `baseUrl`. Schema is resolved at sync time based on the directory contents; sync model is full re-fetch per run.

### `GisRestServicesAggregator`

Aggregates and monitors multiple ArcGIS REST services from a single base URL, emitting one row per service with summary fields (layers, capabilities, status). Full re-fetch per run.

### `GisFeatureLayers`

Lists all feature layers under an ArcGIS REST service URL. One row per layer; full re-fetch per run.

### `GisFeatureLayerFields`

Lists every field defined on a single feature layer (name, type, alias). Full re-fetch per run.

### `GisFeatureLayerFeatures`

Pulls all features from a single feature layer with attribute fields and (optionally) geometry. Full re-fetch per run, bounded by the service's `maxRecordCount`.

## Example usage

### Inspect a service and pull a parcel

1. Add the **GisRestServicesDirectory** dynamic sync table and point its `baseUrl` at your county's ArcGIS directory to enumerate services.
2. Pick a parcel feature service URL from the sync results and call `ServiceInfo("https://.../FeatureServer/0")` to inspect its capabilities and field list.
3. Look up a specific parcel with `LookupParcelByAPN("123-456-789", "https://.../FeatureServer/0")` or by address with `LookupParcelByAddress("123 Main St", "https://.../FeatureServer/0")`.
4. To export every parcel matching an owner into a table, add the **GisFeatureLayerFeatures** sync table pointed at the same layer URL with a `WHERE` clause like `OWNER LIKE '%Smith%'`.

## Limitations

- OAuth helpers expose token strings directly; storing them in doc values is the maker's responsibility.
- Parcel lookups assume the target ArcGIS service exposes recognizable parcel fields (APN, address, owner, assessed value). Field naming varies by jurisdiction; results may be sparse on services with non-standard schemas.
- `GisFeatureLayerFeatures` is bounded by the service's `maxRecordCount`; large layers may need a `WHERE` clause to fit.
- Geometry is only included when explicitly requested via `returnGeometry` / `includeGeometry`.
- The pack performs no caching or rate limiting beyond what the ArcGIS REST library and Coda's fetcher provide.

## Troubleshooting

| Problem                                          | Likely cause                                                                                             | Resolution                                                                                                    |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `GetToken` returns an error                      | Invalid `clientId` / `clientSecret`, or app is not authorized for token exchange                         | Verify the OAuth app credentials in your ArcGIS Online/Enterprise admin console                               |
| `ValidateToken` returns `false`                  | Token expired or was revoked                                                                             | Mint a fresh token with `GetToken` or `RefreshToken`                                                          |
| `LookupParcelBy*` returns nothing                | Provider service does not expose APN/address/owner under expected field names, or the value didn't match | Use `ServiceInfo` to inspect the layer's actual field names and pass them via the optional `fields` parameter |
| `QueryFeatures` returns fewer rows than expected | Result hit the service's `maxRecordCount` cap                                                            | Page using `resultOffset` and `resultRecordCount`, or add a stricter `WHERE` clause                           |
| `ValidateServiceUrl` reports invalid             | URL is not an ArcGIS REST endpoint or is unreachable from Coda                                           | Open `<url>?f=pjson` in a browser and confirm it returns service JSON                                         |
| Sync table fails with a 4xx                      | Layer is private and the pack has no token                                                               | Use a public layer, or fetch features manually with a token-bearing URL                                       |

## Development notes

- Entry point: `src/pack.ts`.
- Validate: `pnpm coda:validate`.
- Build: `pnpm coda:build` (or `pnpm build`, which cleans `dist/` first).
- Watch: `pnpm build:watch`.
- Upload: `pnpm coda:upload`; release with `pnpm coda:release`; beta uploads via `pnpm upload:beta`.
- Tests: `pnpm test` (Mocha).
- Lint / typecheck / format: `pnpm lint`, `pnpm typecheck`, `pnpm format`.

## Repository

- Source: https://github.com/ramiisaac/coda-pack-arcgis-service-inspector
- Issue tracking: https://github.com/ramiisaac/coda-pack-arcgis-service-inspector/issues

## License

MIT -- see [LICENSE](LICENSE).

## Author

Rami Isaac <raisaac@icloud.com> -- https://github.com/ramiisaac
