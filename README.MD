# Coda Pack

## Overview

This Coda Pack integrates with ArcGIS Rest Services, allowing you to access and analyze geospatial data directly within your Coda documents. It provides tables, custom cards, custom columns, and formulas to interact with various ArcGIS data sources.

## Data Source

- **Network Domain:** `arcgis.com`
  i.e. `pack.addNetworkDomain('arcgis.com');`

**Note:** Coda currently supports only one network domain per pack. Therefore, all ArcGIS Rest Services Directories used in this pack must be hosted on the same domain (`arcgis.com`).

## Tables

### GisRestServicesProvider

This table acts as a central registry for all available ArcGIS data sources. It's a static list with the following columns:

- **Type:** (City, County, Census, etc.)
- **Name:** The name of the data source.
- **URL:** The URL of the ArcGIS Rest Service endpoint.
- **Contact:**
  - **Website:**
  - **Email:**
  - **Phone:**
- **Code:**
  - **CodeLink:**
  - **CodePublisher:**
  - **CodeTitle:**
  - **CodeTitle2:**
  - **ComprehensivePlan:**
- **Other:**
- **Officials:**
- **Population:**

### Other Tables

- **GisRestServicesDirectory:** Syncs ArcGIS Rest Services Directories.
- **GisRestServices:** Syncs ArcGIS Rest Services.
- **GisFeatureLayers:** Syncs ArcGIS Feature Layers.
- **GisFeatureLayerFields:** Syncs ArcGIS Feature Layer Fields.
- **GisFeatureLayerFeatures:** Syncs ArcGIS Feature Layer Features.
- **GisFeatureLayerFeatureAttributes:** Syncs ArcGIS Feature Layer Feature Attributes.
- **GisFeatureLayerFeatureGeometry:** Syncs ArcGIS Feature Layer Feature Geometry.

## Custom Cards

### Parcels

Provides detailed information and analysis related to parcel data:

- Parcel Tax
- Parcel Tax History
- Parcel Tax Details
- Parcel Tax Details by Year
- Parcel Tax Details by Year and Quarter
- Sales
- Sales History
- Sales Details
- Ownership
- Ownership History
- Ownership Details
- Ownership Details by Year
- Ownership Details by Year and Quarter
- Zoning
- Zoning History
- Zoning Details
- Zoning Details by Year
- Zoning Details by Year and Quarter

## Custom Columns

- **Parcel Lookup by APN:** Returns parcel details for a given APN.
- **Parcel Lookup by Address:** Returns parcel details for a given address.
- **Parcel Lookup by Parcel ID:** Returns parcel details for a given parcel ID.

## Formulas

### Parcel Analysis

- `=CalculateAverage("Parcels", "VALUE", "ZONING")`: Calculate average property values by zone.
- `=CountFieldValues("Parcels", "ZONING")`: Analyze zoning distribution.
- `=AnalyzeRanges("Parcels", "TOTAL_VALUE", 10)`: Analyze property values in ranges.
- `=FindNearest("Parcels", "Schools", 47.978, -122.202, 5)`: Find nearest schools to a property (replace `Schools` with the appropriate service name and provide latitude and longitude).
- `=AnalyzeTimeField("Parcels", "SALE_DATE", "MONTH")`: Analyze sales patterns by month.
- `=InspectService("Parcels")`: Get all fields in the Parcels service.
- `=QueryFeatures("Parcels", "OBJECTID,ADDRESS,VALUE,ACRES", "VALUE > 500000", 100)`: Query specific parcel data.
- `=SpatialQuery("Parcels", 47.978, -122.202, 1, "ADDRESS,VALUE")`: Find properties within 1 mile of a point (provide latitude, longitude, distance, and desired fields).
- `=CalculateStats("Parcels", "VALUE", "VALUE > 0", "ZONING")`: Calculate average property values by zone (with a condition).

### ArcGIS Service Interaction

- `=AvailableServices`: Lists all available ArcGIS services in the specified GIS directory.
- `=ServiceFeatures`: Lists features from a specific ArcGIS service with detailed attributes.
- `=IncrementalServiceFeatures`: Incrementally syncs new or updated features from ArcGIS services.
- `=ListFeatureLayers`: List all layers within a specified Feature Service.
- `=ListAllArcGISServices`: List all discovered ArcGIS services from the base URL.
