# GIS REST Services Directory Pack

A Coda Pack for interfacing with ArcGIS REST Services Directories.

## Features

- Generates realistic sample GIS REST services directory data

## Development

1. Install dependencies: `yarn install`
2. Validate the pack: `yarn validate`
3. Build the pack: `yarn build`
4. Upload to Coda: `yarn upload`

## Initialize the pack for Coda

1. `coda create`

## Structure

The pack consists of:

- `src/pack.ts` - Main pack definition
  - `src/syncTables/GisRestServicesDirectory.ts` - Sync table implementation
- `src/schemas/GisRestServicesDirectory.ts` - Data schemas

## License

MIT
