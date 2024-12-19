import * as coda from "@codahq/packs-sdk";
import { makeNumberSchema, makeObjectSchema, makeStringSchema } from "../helpers";

export async function getServiceSchema(
  context: coda.ExecutionContext,
  url: string
): Promise<coda.Schema> {
  const response = await context.fetcher.fetch({
    method: "GET",
    url: `${url}?f=pjson`,
  });

  const data = response.body;
  const properties: coda.ObjectSchemaProperties = {
    name: makeStringSchema({
      description: "Name of the service or feature",
    }),
    type: makeStringSchema({
      description: "Type of the service or feature",
    }),
    url: makeStringSchema({ 
      description: "URL of the service or feature",
      codaType: coda.ValueHintType.Url,
    }),
    serviceType: makeStringSchema({
      description: "Category of service (Directory, Layer, Feature, etc)",
    }),
  };

  if (data.serviceDescription) {
    properties.serviceDescription = makeStringSchema({
      description: "Description of the service",
    });
  }

  if (data.currentVersion) {
    properties.version = makeNumberSchema({
      description: "Version of the service",
    });
  }

  if (data.capabilities) {
    properties.capabilities = makeStringSchema({
      description: "Available capabilities of the service",
    });
  }

  if (data.layers) {
    properties.layerId = makeStringSchema({
      description: "Unique identifier for the layer",
    });
    properties.geometryType = makeStringSchema({
      description: "Type of geometry used in the layer",
    });
    properties.description = makeStringSchema({
      description: "Layer description",
    });
    properties.copyrightText = makeStringSchema({
      description: "Copyright information",
    });
    properties.minScale = makeNumberSchema({
      description: "Minimum scale for layer visibility",
    });
    properties.maxScale = makeNumberSchema({
      description: "Maximum scale for layer visibility",
    });
    properties.defaultVisibility = makeStringSchema({
      description: "Whether the layer is visible by default",
    });
  }

  properties.metadata = makeObjectSchema({
    properties: {
      created: makeStringSchema({ 
        description: "Creation date",
        codaType: coda.ValueHintType.DateTime,
      }),
      modified: makeStringSchema({
        description: "Last modified date",
        codaType: coda.ValueHintType.DateTime,
      }),
      access: makeStringSchema({
        description: "Access level",
      }),
      status: makeStringSchema({
        description: "Service status",
      }),
    },
    displayProperty: "modified",
  });

  if (data.fields) {
    data.fields.forEach(field => {
      properties[field.name] = getFieldSchema(field);
    });
  }

  if (data.spatialReference) {
    properties.spatialReference = makeObjectSchema({
      properties: {
        wkid: makeNumberSchema({
          description: "Well-known ID of the spatial reference system",
        }),
        latestWkid: makeNumberSchema({
          description: "Latest well-known ID",
        }),
      },
      displayProperty: "wkid",
    });
  }

  return makeObjectSchema({
    properties,
    displayProperty: "name",
    idProperty: "url",
    featuredProperties: [
      "name", 
      "type", 
      "serviceType",
      "description",
      "version",
      ...(data.fields?.map(f => f.name) || []),
    ],
  });
}

function getFieldSchema(field: any): coda.Schema {
  const baseSchema = {
    description: field.description || field.alias || field.name,
  };

  switch (field.type) {
    case "esriFieldTypeOID":
    case "esriFieldTypeInteger":
    case "esriFieldTypeSmallInteger":
      return makeNumberSchema({
        ...baseSchema,
      });
    case "esriFieldTypeDouble":
    case "esriFieldTypeSingle":
      return makeNumberSchema({
        ...baseSchema,
      });
    case "esriFieldTypeDate":
      return makeStringSchema({
        ...baseSchema,
        codaType: coda.ValueHintType.DateTime,
      });
    case "esriFieldTypeString":
      return makeStringSchema({
        ...baseSchema,
        codaType: field.domain?.codedValues ? 
          coda.ValueHintType.SelectList : undefined,
        options: field.domain?.codedValues?.map(cv => cv.name),
      });
    case "esriFieldTypeGeometry":
      return makeStringSchema({
        ...baseSchema,
        codaType: coda.ValueHintType.Url,
      });
    default:
      return makeStringSchema(baseSchema);
  }
}

export async function getFeatureLayerSchema(
  context: coda.ExecutionContext,
  url: string
): Promise<coda.Schema> {
  const response = await context.fetcher.fetch({
    method: "GET",
    url: `${url}?f=pjson`,
  });

  const data = response.body;
  const properties: coda.ObjectSchemaProperties = {
    objectId: makeStringSchema({
      description: "Unique identifier for the feature",
    }),
    name: makeStringSchema({
      description: "Name or title of the feature",
    }),
    type: makeStringSchema({
      description: "Feature type",
    }),
  };

  if (data.fields) {
    data.fields.forEach(field => {
      properties[field.name] = getFieldSchema(field);
    });
  }

  if (data.geometryType) {
    properties["geometry"] = makeStringSchema({
      description: `Geometry data (${data.geometryType})`,
      codaType: coda.ValueHintType.Url,
    });
    
    if (data.spatialReference) {
      properties["spatialReference"] = makeObjectSchema({
        properties: {
          wkid: makeNumberSchema({
            description: "Well-known ID of the spatial reference system",
          }),
          latestWkid: makeNumberSchema({
            description: "Latest well-known ID",
          }),
        },
        displayProperty: "wkid",
      });
    }
  }

  return makeObjectSchema({
    properties,
    displayProperty: data.displayField || "name",
    idProperty: data.objectIdFieldName || "OBJECTID",
    featuredProperties: [
      data.objectIdFieldName || "OBJECTID",
      data.displayField || "name",
      "type",
      ...(data.fields?.filter(f => f.type !== "esriFieldTypeOID")
                     .slice(0, 5)
                     .map(f => f.name) || []),
    ],
  });
} 