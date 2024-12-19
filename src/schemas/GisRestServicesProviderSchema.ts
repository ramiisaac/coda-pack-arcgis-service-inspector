import * as coda from "@codahq/packs-sdk";
import {
    makeObjectSchema,
    makeStringSchema
} from "../helpers";

const ContactSchema = makeObjectSchema({
  properties: {
    Website: makeStringSchema({ codaType: coda.ValueHintType.Url }),
    Email: makeStringSchema({ codaType: coda.ValueHintType.Email }),
    Phone: makeStringSchema(),
  },
  displayProperty: "Website",
});

const CodeSchema = makeObjectSchema({
  properties: {
    CodeLink: makeStringSchema({ codaType: coda.ValueHintType.Url }),
    CodePublisher: makeStringSchema(),
    CodeTitle: makeStringSchema(),
    CodeTitle2: makeStringSchema(),
    ComprehensivePlan: makeStringSchema({ codaType: coda.ValueHintType.Url }),
  },
  displayProperty: "CodeTitle",
});

export const GisRestServicesProviderSchema = makeObjectSchema({
  properties: {
    Type: makeStringSchema(),
    Name: makeStringSchema(),
    URL: makeStringSchema({ codaType: coda.ValueHintType.Url }),
    Contact: ContactSchema,
    Code: CodeSchema,
    Other: makeStringSchema(),
    Officials: makeStringSchema(),
    Population: makeStringSchema(),
    OpenData: makeStringSchema({ codaType: coda.ValueHintType.Url }),
    DataPortal: makeStringSchema({ codaType: coda.ValueHintType.Url }),
  },
  displayProperty: "Name",
  idProperty: "URL",
  featuredProperties: ["Type", "Name", "URL", "OpenData"],
});

export const GisRestServicesProviderTable = {
  sync: {
    schema: {
      type: coda.ValueType.Array,
      items: GisRestServicesProviderSchema,
    },
    getter: async function (context: coda.ExecutionContext) {
      const providers = [
        {
          Type: "County",
          Name: "King County",
          URL: "https://gisdata.kingcounty.gov/arcgis/rest/services",
          OpenData: "https://gis-kingcounty.opendata.arcgis.com/",
          DataPortal: "https://data.kingcounty.gov/",
          Contact: {
            Website: "https://kingcounty.gov/",
            Email: "gis@kingcounty.gov",
            Phone: "206-477-4000",
          },
        },
        {
          Type: "County",
          Name: "Snohomish County",
          URL: "https://services6.arcgis.com/z6WYi9VRHfgwgtyW/ArcGIS/rest/services",
          OpenData: "https://snohomish-county-open-data-portal-snoco-gis.hub.arcgis.com/",
          Contact: {
            Website: "https://snohomishcountywa.gov/",
            Email: "gis@snoco.org",
            Phone: "425-388-3411",
          },
        },
        {
          Type: "County",
          Name: "Pierce County",
          URL: "https://services.arcgis.com/nSZVuSZjHpEZZbRo/arcgis/rest/services",
          OpenData: "https://gisdata-piercecowa.opendata.arcgis.com/",
          DataPortal: "https://data.piercecountywa.gov/",
          Contact: {
            Website: "https://www.piercecountywa.gov/",
            Email: "pcgis@piercecountywa.gov",
            Phone: "253-798-7200",
          },
        },
        {
          Type: "County",
          Name: "Thurston County",
          URL: "https://services.arcgis.com/0xnwbwUttaTjns4i/arcgis/rest/services",
          OpenData: "https://gisdata-thurston.opendata.arcgis.com/",
          Contact: {
            Website: "https://www.thurstoncountywa.gov/",
            Email: "gis@co.thurston.wa.us",
            Phone: "360-786-5490",
          },
        },
        {
          Type: "County",
          Name: "Kitsap County",
          URL: "https://services.arcgis.com/sPNPYMYhpVr76yXE/arcgis/rest/services",
          OpenData: "https://data-kitsap.opendata.arcgis.com/",
          Contact: {
            Website: "https://www.kitsapgov.com/",
            Email: "gis@kitsap.gov",
            Phone: "360-337-5777",
          },
        },
        {
          Type: "City",
          Name: "Kirkland",
          URL: "https://services2.arcgis.com/loGMwowmR0OPlOQb/ArcGIS/rest/services",
          OpenData: "https://data-kirkland.opendata.arcgis.com/",
          Contact: {
            Website: "https://www.kirklandwa.gov/",
            Email: "gis@kirklandwa.gov",
            Phone: "425-587-3000",
          },
        },
        {
          Type: "City",
          Name: "Seattle",
          URL: "https://services.arcgis.com/ZOyb2t4B0UYuYNYH/arcgis/rest/services",
          OpenData: "https://data-seattlecitygis.opendata.arcgis.com/",
          DataPortal: "https://data.seattle.gov/",
          Contact: {
            Website: "https://www.seattle.gov/",
            Email: "gis@seattle.gov",
            Phone: "206-684-2489",
          },
        },
        {
          Type: "City",
          Name: "Bellevue",
          URL: "https://services.arcgis.com/sBZH0nd0hPX6YBtq/arcgis/rest/services",
          OpenData: "https://data.bellevuewa.gov/",
          Contact: {
            Website: "https://bellevuewa.gov/",
            Email: "gis@bellevuewa.gov",
            Phone: "425-452-6800",
          },
        },
        {
          Type: "City",
          Name: "Redmond",
          URL: "https://services1.arcgis.com/JpqQpM1j8UvCNgPO/arcgis/rest/services",
          OpenData: "https://data-redmond.opendata.arcgis.com/",
          Contact: {
            Website: "https://www.redmond.gov/",
            Email: "gis@redmond.gov",
            Phone: "425-556-2900",
          },
        },
        {
          Type: "City",
          Name: "Everett",
          URL: "https://services.arcgis.com/BHKu98pz4056WHYM/arcgis/rest/services",
          OpenData: "https://data-everettwa.opendata.arcgis.com/",
          Contact: {
            Website: "https://www.everettwa.gov/",
            Email: "gis@everettwa.gov",
            Phone: "425-257-8800",
          },
        },
        {
          Type: "City",
          Name: "Tacoma",
          URL: "https://services.arcgis.com/dFG3h0zYqjX1YQMP/arcgis/rest/services",
          OpenData: "https://data.cityoftacoma.org/",
          Contact: {
            Website: "https://www.cityoftacoma.org/",
            Email: "gis@cityoftacoma.org",
            Phone: "253-591-5000",
          },
        }
      ];

      return {
        result: providers.sort((a, b) => {
          // Sort by Type first (County before City)
          if (a.Type !== b.Type) {
            return a.Type.localeCompare(b.Type);
          }
          // Then by Name
          return a.Name.localeCompare(b.Name);
        }),
      };
    },
  },
}; 