// {root}/src/formulas/LookupParcel.ts

import * as coda from "@codahq/packs-sdk";

export const pack = coda.newPack();

pack.addFormula({
  name: "LookupParcel",
  description: "LookupParcel",
  parameters: [],
  resultType: coda.ValueType.String,
  execute: async function ([], context) {
    return "LookupParcel";
  },
});
