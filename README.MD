# Coda Pack for ArcGIS REST Services

## Overview

This Coda Pack provides a powerful integration with ArcGIS REST Services, enabling you to access, visualize, and analyze geospatial data directly within your Coda documents. It offers a variety of tools, including sync tables, custom cards, custom columns, and formulas, to interact with diverse ArcGIS data sources.

## Data Source

- **Network Domain:** `arcgis.com`
  - `pack.addNetworkDomain('arcgis.com');`

**Note:** Coda currently supports only one network domain per pack. Therefore, all ArcGIS REST Services used in this pack must be hosted on the same domain (`arcgis.com`).

## Tables

### GisRestServicesProvider

This table serves as a central registry for available ArcGIS data sources. It's a static list with the following columns:

- **Type:** (City, County, Census, etc.)
- **Name:** The name of the data source.
- **URL:** The URL of the ArcGIS REST Service endpoint.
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
- **OpenData:**
- **DataPortal:**

### Other Tables

- **GisRestServicesDirectory:** Dynamically syncs ArcGIS REST Services Directories, allowing you to browse and select services.
- **AllGisServices:** Aggregates all discovered ArcGIS services into a single hierarchical view.
- **GisFeatureLayers:** _(Planned)_ Syncs ArcGIS Feature Layers.
- **GisFeatureLayerFields:** _(Planned)_ Syncs ArcGIS Feature Layer Fields.
- **GisFeatureLayerFeatures:** _(Planned)_ Syncs ArcGIS Feature Layer Features.
- **GisFeatureLayerFeatureAttributes:** _(Planned)_ Syncs ArcGIS Feature Layer Feature Attributes.
- **GisFeatureLayerFeatureGeometry:** _(Planned)_ Syncs ArcGIS Feature Layer Feature Geometry.

## Custom Cards

### Parcels

Provides detailed information and analysis related to parcel data:

- Parcel Tax _(Partially Implemented)_
- Parcel Tax History _(Planned)_
- Parcel Tax Details _(Planned)_
- Parcel Tax Details by Year _(Planned)_
- Parcel Tax Details by Year and Quarter _(Planned)_
- Sales _(Planned)_
- Sales History _(Planned)_
- Sales Details _(Planned)_
- Ownership _(Planned)_
- Ownership History _(Planned)_
- Ownership Details _(Planned)_
- Ownership Details by Year _(Planned)_
- Ownership Details by Year and Quarter _(Planned)_
- Zoning _(Planned)_
- Zoning History _(Planned)_
- Zoning Details _(Planned)_
- Zoning Details by Year _(Planned)_
- Zoning Details by Year and Quarter _(Planned)_

## Custom Columns

- **Parcel Lookup by APN:** _(Planned)_ Returns parcel details for a given APN.
- **Parcel Lookup by Address:** _(Planned)_ Returns parcel details for a given address.
- **Parcel Lookup by Parcel ID:** _(Planned)_ Returns parcel details for a given parcel ID.

## Formulas

### Parcel Analysis

- `=CalculateAverage("Parcels", "VALUE", "ZONING")`: _(Planned)_ Calculate average property values by zone.
- `=CountFieldValues("Parcels", "ZONING")`: _(Planned)_ Analyze zoning distribution.
- `=AnalyzeRanges("Parcels", "TOTAL_VALUE", 10)`: _(Planned)_ Analyze property values in ranges.
- `=FindNearest("Parcels", "Schools", 47.978, -122.202, 5)`: _(Planned)_ Find nearest schools to a property (replace `Schools` with the appropriate service name and provide latitude and longitude).
- `=AnalyzeTimeField("Parcels", "SALE_DATE", "MONTH")`: _(Planned)_ Analyze sales patterns by month.
- `=InspectService("Parcels")`: _(Planned)_ Get all fields in the Parcels service.
- `=QueryFeatures("Parcels", "OBJECTID,ADDRESS,VALUE,ACRES", "VALUE > 500000", 100)`: _(Planned)_ Query specific parcel data.
- `=SpatialQuery("Parcels", 47.978, -122.202, 1, "ADDRESS,VALUE")`: _(Planned)_ Find properties within 1 mile of a point (provide latitude, longitude, distance, and desired fields).
- `=CalculateStats("Parcels", "VALUE", "VALUE > 0", "ZONING")`: _(Planned)_ Calculate average property values by zone (with a condition).

### ArcGIS Service Interaction

- `=AvailableServices`: _(Planned)_ Lists all available ArcGIS services in the specified GIS directory.
- `=ServiceFeatures`: _(Planned)_ Lists features from a specific ArcGIS service with detailed attributes.
- `=IncrementalServiceFeatures`: _(Planned)_ Incrementally syncs new or updated features from ArcGIS services.
- `=ListFeatureLayers`: _(Planned)_ List all layers within a specified Feature Service.
- `=ListAllArcGISServices`: _(Planned)_ List all discovered ArcGIS services from the base URL.

## Unimplemented Features Checklist

- [ ] **GisFeatureLayers Table**
- [ ] **GisFeatureLayerFields Table**
- [ ] **GisFeatureLayerFeatures Table**
- [ ] **GisFeatureLayerFeatureAttributes Table**
- [ ] **GisFeatureLayerFeatureGeometry Table**
- [ ] **Parcel Tax History Card**
- [ ] **Parcel Tax Details Card**
- [ ] **Parcel Tax Details by Year Card**
- [ ] **Parcel Tax Details by Year and Quarter Card**
- [ ] **Sales Card**
- [ ] **Sales History Card**
- [ ] **Sales Details Card**
- [ ] **Ownership Card**
- [ ] **Ownership History Card**
- [ ] **Ownership Details Card**
- [ ] **Ownership Details by Year Card**
- [ ] **Ownership Details by Year and Quarter Card**
- [ ] **Zoning Card**
- [ ] **Zoning History Card**
- [ ] **Zoning Details Card**
- [ ] **Zoning Details by Year Card**
- [ ] **Zoning Details by Year and Quarter Card**
- [ ] **Parcel Lookup by APN Custom Column**
- [ ] **Parcel Lookup by Address Custom Column**
- [ ] **Parcel Lookup by Parcel ID Custom Column**
- [ ] **`CalculateAverage` Formula**
- [ ] **`CountFieldValues` Formula**
- [ ] **`AnalyzeRanges` Formula**
- [ ] **`FindNearest` Formula**
- [ ] **`AnalyzeTimeField` Formula**
- [ ] **`InspectService` Formula**
- [ ] **`QueryFeatures` Formula**
- [ ] **`SpatialQuery` Formula**
- [ ] **`CalculateStats` Formula**
- [ ] **`AvailableServices` Formula**
- [ ] **`ServiceFeatures` Formula**
- [ ] **`IncrementalServiceFeatures` Formula**
- [ ] **`ListFeatureLayers` Formula**
- [ ] **`ListAllArcGISServices` Formula**

## Suggested Enhancements Checklist

- [ ] **Implement caching for API requests** to improve performance and reduce redundant calls.
- [ ] **Add support for different authentication methods** (e.g., API keys, OAuth 2.0).
- [ ] **Implement rate limiting** to avoid exceeding API usage limits.
- [ ] **Add more robust error handling** and user-friendly error messages.
- [ ] **Improve the UI/UX** of the pack, including better descriptions and parameter hints.
- [ ] **Add more comprehensive documentation** for each feature and formula.
- [ ] **Implement more advanced query capabilities** (e.g., spatial queries, complex filters).
- [ ] **Add support for different geometry types** (e.g., polygons, lines).
- [ ] **Implement data transformation and aggregation** capabilities.
- [ ] **Add support for web maps and scenes**
- [ ] **Implement a more robust method for handling large datasets**
- [ ] **Add support for ArcGIS Online and ArcGIS Enterprise**
- [ ] **Implement a way to refresh the list of available services**
- [ ] **Add a way to configure the network domain**
- [ ] **Implement a way to configure the API version**
- [ ] **Add support for custom projections**
- [ ] **Implement a way to handle different data types**
- [ ] **Add support for attachments**
- [ ] **Implement a way to handle related tables**
- [ ] **Add support for editing features**
- [ ] **Implement a way to handle raster data**
- [ ] **Add support for geocoding**
- [ ] **Implement a way to handle time-enabled layers**
- [ ] **Add support for custom renderers**
- [ ] **Implement a way to handle subtypes and domains**
- [ ] **Add support for versioned editing**
- [ ] **Implement a way to handle secured services**
- [ ] **Add support for feature templates**
- [ ] **Implement a way to handle offline data**
- [ ] **Add support for mobile map packages**
- [ ] **Implement a way to handle 3D data**
- [ ] **Add support for network analysis**
- [ ] **Implement a way to handle geoprocessing services**
- [ ] **Add support for custom widgets**
- [ ] **Implement a way to handle custom tools**
- [ ] **Add support for custom workflows**
- [ ] **Implement a way to handle custom reports**
- [ ] **Add support for custom dashboards**
- [ ] **Implement a way to handle custom apps**
- [ ] **Add support for custom solutions**
