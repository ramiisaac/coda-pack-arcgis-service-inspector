// {root}/src/cards/ParcelCard.ts
import * as coda from "@codahq/packs-sdk";

// Schema for parcel information
const ParcelCardSchema = coda.makeObjectSchema({
  properties: {
    parcelId: { type: coda.ValueType.String, description: "Parcel identifier" },
    address: { type: coda.ValueType.String, description: "Property address" },
    owner: { type: coda.ValueType.String, description: "Property owner" },
    landUse: { type: coda.ValueType.String, description: "Land use designation" },
    zoning: { type: coda.ValueType.String, description: "Zoning classification" },
    acreage: { 
      type: coda.ValueType.Number, 
      description: "Property size in acres",
      precision: 2,
    },
    value: {
      type: coda.ValueType.Number,
      description: "Assessed value",
      codaType: coda.ValueHintType.Currency,
    },
    mapUrl: {
      type: coda.ValueType.String,
      description: "Link to parcel on map",
      codaType: coda.ValueHintType.Url,
    },
    lastUpdated: {
      type: coda.ValueType.String,
      description: "Last update date",
      codaType: coda.ValueHintType.DateTime,
    },
  },
  displayProperty: "address",
  featuredProperties: ["parcelId", "owner", "value", "mapUrl"],
  identity: {
    name: "Parcel",
    formula: { name: "ParcelCard", parameters: ["parcelId"] },
  },
});

// Define the formula directly using coda.makeFormula
export const ParcelCard = coda.makeFormula({
  name: "ParcelCard",
  description: "Get detailed information about a parcel",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "parcelId",
      description: "The parcel identifier",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "provider",
      description: "The GIS service provider",
      autocomplete: async function (context, search) {
        const providers = await context.fetcher.fetch({
          method: "GET",
          url: "https://services6.arcgis.com/z6WYi9VRHfgwgtyW/ArcGIS/rest/services?f=pjson",
        });
        return coda.autocompleteSearchObjects(
          search,
          providers.body.services,
          "name",
          "url"
        );
      },
    }),
  ],
  resultType: coda.ValueType.Object,
  schema: ParcelCardSchema,
  execute: async function ([parcelId, provider], context) {
    // Fetch parcel data from the selected provider
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda.withQueryParams(`${provider}/query`, {
        f: "json",
        where: `PIN='${parcelId}'`,
        outFields: "*",
      }),
    });

    const parcel = response.body.features[0]?.attributes;
    if (!parcel) {
      throw new coda.UserVisibleError(`Parcel ${parcelId} not found`);
    }

    return {
      parcelId: parcel.PIN || parcelId,
      address: parcel.SITUS || parcel.ADDRESS || "No address available",
      owner: parcel.OWNER || "Unknown owner",
      landUse: parcel.LANDUSE || parcel.LAND_USE || "Unknown",
      zoning: parcel.ZONING || "Unknown",
      acreage: parcel.ACRES || parcel.ACREAGE || 0,
      value: parcel.VALUE || parcel.TOTAL_VALUE || 0,
      mapUrl: `${provider}/map?parcel=${parcelId}`,
      lastUpdated: new Date().toISOString(),
    };
  },
});
