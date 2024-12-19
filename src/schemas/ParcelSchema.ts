// // {root}/src/schemas/ParcelSchema.ts

// import * as coda from "@codahq/packs-sdk";

// export const ParcelSchema = coda.makeSchema({
//   name: "Parcel",
//   description: "Parcel",
//   fields: {   
//     name: coda.makeSchemaField({ type: coda.FieldType.String }),
//   },
//   primaryKey: ["name"],
//   syncKeys: ["name"],
//   sync: {
//     url: "https://api.example.com/parcels",
//     method: "GET",
//     responseType: "json",
//   },
// });
