# Coda ArcGIS Services Directory Pack II

An advanced Coda Pack for integrating with ArcGIS REST Services, focusing on dynamic service discovery, enhanced parcel data analysis, and rich geospatial data interaction. This pack is designed for professionals in real estate, urban planning, and municipal government who need to work with complex GIS data within their Coda documents.

## Features

- **Centralized Data Source Registry**: Manage all your ArcGIS service providers from a single, organized table.
- **Dynamic Service Discovery**: Automatically discover and sync services, folders, and layers from any ArcGIS REST endpoint.
- **Hierarchical Service Aggregation**: View all discovered services in a clean, hierarchical structure.
- **Advanced Parcel Analysis**: Perform complex queries and analysis on parcel data, including tax and sales history.
- **Rich Data Visualization**: Use custom cards to display detailed parcel information in a user-friendly format.
- **Powerful Geospatial Formulas**: Execute spatial queries, calculate statistics, and analyze data without leaving Coda.
- **Scalable Architecture**: Built to handle large and complex GIS datasets efficiently.

## Setup

### 1. Installation

1.  In your Coda document, click "Packs" in the left sidebar.
2.  Search for "ArcGIS Services Directory II" or install this pack directly.
3.  Click "Install".
4.  No authentication is required as this pack is designed to work with public ArcGIS REST services.

### 2. Network Domain Configuration

This pack is configured to access services hosted on the `arcgis.com` domain. Ensure that your target ArcGIS REST services are available through this domain.

## Core Concepts

### GisRestServicesProvider Table

The `GisRestServicesProvider` table is the heart of this pack. It acts as a central registry where you define the ArcGIS data sources you want to connect to. This table is a static list that you populate with information about each provider (e.g., city, county, or federal agency). Once a provider is registered here, the pack's other tables can dynamically discover and sync its services.

## Sync Tables

### GisRestServicesProvider

A static table to register and manage your ArcGIS data sources.

**Columns:**
- **Type**: The category of the data source (e.g., City, County, Census).
- **Name**: The name of the data provider.
- **URL**: The base URL of the ArcGIS REST Service endpoint.
- **Contact**: Contact information for the provider (Website, Email, Phone).
- **Code**: Links to municipal codes or comprehensive plans.
- **Population**: Official population data.
- **OpenData**: Link to the provider's open data portal.

### GisRestServicesDirectory

Dynamically syncs the contents of an ArcGIS REST Services Directory URL provided in the `GisRestServicesProvider` table. It allows you to browse folders and services.

### AllGisServices

Aggregates all discovered ArcGIS services from all registered providers into a single, comprehensive, and hierarchical view. This table provides a complete catalog of all accessible GIS data.

### Dynamic Feature Tables

The pack is designed to dynamically generate sync tables for discovered ArcGIS Feature Layers, including:
- **GisFeatureLayers**: Syncs the layers within a selected Feature Service.
- **GisFeatureLayerFields**: Syncs the fields (schema) for a selected layer.
- **GisFeatureLayerFeatures**: Syncs the actual feature data (the rows) from a layer.
- **GisFeatureLayerFeatureAttributes**: Syncs the non-spatial attributes of features.
- **GisFeatureLayerFeatureGeometry**: Syncs the geometric data for features.

## Custom Cards

### ParcelCard

A rich, detailed view for parcel data. When you have a table of parcels, this card provides a comprehensive overview of a single property.

**Features:**
- **Parcel Details**: Displays key information like APN, address, and legal description.
- **Tax History**: Visualizes historical tax assessment and payment data.
- **Sales History**: Shows a timeline of property sales and transaction amounts.
- **Ownership Information**: Lists current and past owner details.
- **Zoning Data**: Provides current zoning designations and links to relevant regulations.

## Formulas

### Parcel & Geospatial Analysis

#### QueryFeatures
Query specific features from a service with advanced filtering.
`=QueryFeatures("Parcels", "OBJECTID,ADDRESS,VALUE,ACRES", "VALUE > 500000", 100)`

#### SpatialQuery
Find properties within a specified distance of a geographic point.
`=SpatialQuery("Parcels", 47.978, -122.202, 1, "ADDRESS,VALUE")`

#### CalculateAverage
Calculate the average value of a numeric field, grouped by another field.
`=CalculateAverage("Parcels", "VALUE", "ZONING")`

#### FindNearest
Find the nearest features from one service to a point or feature in another.
`=FindNearest("Parcels", "Schools", 47.978, -122.202, 5)`

#### AnalyzeTimeField
Analyze date-based patterns in your data (e.g., sales by month).
`=AnalyzeTimeField("Parcels", "SALE_DATE", "MONTH")`

### Service Interaction

#### AvailableServices
Lists all available ArcGIS services in a specified GIS directory.

#### ListAllArcGISServices
Lists all discovered ArcGIS services from a base URL.

#### InspectService
Retrieves the schema (fields and types) for a specified service.
`=InspectService("Parcels")`

## Use Cases

- **Real Estate Development**: Analyze property values, zoning regulations, and sales history to identify investment opportunities.
- **Municipal Government**: Manage and analyze city or county parcel data, infrastructure assets, and public services.
- **Urban Planning**: Use spatial queries to assess the impact of new developments and analyze demographic data.
- **Environmental Assessment**: Sync and analyze environmental data layers to monitor changes and assess risks.

## Error Handling and Best Practices

- **Valid URLs**: Ensure all URLs in the `GisRestServicesProvider` table point to valid ArcGIS REST Service endpoints.
- **Network Domain**: Remember that all services must be on the `arcgis.com` domain.
- **Query Performance**: Use specific `WHERE` clauses in formulas like `QueryFeatures` to limit the amount of data returned and improve performance.
- **Start Small**: When connecting to a new provider, start by syncing a single, small service to ensure the connection is working correctly.

## Author

Created by **Rami Isaac**  
GitHub: [github.com/ramiisaac](https://github.com/ramiisaac)

## License

ISC License