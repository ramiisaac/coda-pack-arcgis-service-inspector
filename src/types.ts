// Canonical ArcGIS REST response interfaces for the inspector pack.
// Only fields actually read by this pack are declared.

export interface ArcGisSpatialReference {
  wkid?: number;
  latestWkid?: number;
  wkt?: string;
}

export interface ArcGisPoint {
  x: number;
  y: number;
  z?: number;
  m?: number;
  spatialReference?: ArcGisSpatialReference;
}

export interface ArcGisPolyline {
  paths: number[][][];
  spatialReference?: ArcGisSpatialReference;
}

export interface ArcGisPolygon {
  rings: number[][][];
  spatialReference?: ArcGisSpatialReference;
}

export interface ArcGisExtent {
  xmin: number;
  ymin: number;
  xmax: number;
  ymax: number;
  spatialReference?: ArcGisSpatialReference;
}

export type ArcGisGeometry =
  | ArcGisPoint
  | ArcGisPolyline
  | ArcGisPolygon
  | ArcGisExtent;

/**
 * Loose geometry shape used by query responses where paths/rings/coordinates
 * may all appear depending on geometry type. Consumers narrow before use.
 */
export interface ArcGisQueryGeometry {
  type?: string;
  coordinates?: unknown;
  paths?: number[][][];
  rings?: number[][][];
  x?: number;
  y?: number;
  z?: number;
  m?: number;
  spatialReference?: ArcGisSpatialReference;
}

export interface ArcGisCodedValue {
  name: string;
  code: string | number;
}

export interface ArcGisFieldDomain {
  type: string;
  name?: string;
  description?: string;
  codedValues?: ArcGisCodedValue[];
  range?: { min?: number; max?: number } | [number, number];
}

export interface ArcGisField {
  name: string;
  type: string;
  alias?: string;
  length?: number;
  domain?: ArcGisFieldDomain | null;
  defaultValue?: string | number | boolean | null;
  nullable?: boolean;
  editable?: boolean;
  precision?: number;
  scale?: number;
  description?: string;
}

export type ArcGisAttributes = Record<string, unknown>;

export interface ArcGisFeature<
  Attrs extends ArcGisAttributes = ArcGisAttributes,
> {
  attributes: Attrs;
  geometry?: ArcGisQueryGeometry;
}

export interface ArcGisError {
  code: number;
  message: string;
  details?: string[];
}

export interface ArcGisQueryResponse<
  Attrs extends ArcGisAttributes = ArcGisAttributes,
> {
  features?: ArcGisFeature<Attrs>[];
  fields?: ArcGisField[];
  geometryType?: string;
  spatialReference?: ArcGisSpatialReference;
  exceededTransferLimit?: boolean;
  objectIdFieldName?: string;
  globalIdFieldName?: string;
  error?: ArcGisError;
}

export interface ArcGisLayerSummary {
  id: number;
  name: string;
  type?: string;
  geometryType?: string;
  description?: string;
  copyrightText?: string;
  defaultVisibility?: boolean;
  minScale?: number;
  maxScale?: number;
  canModifyLayer?: boolean;
  canScaleSymbols?: boolean;
  hasAttachments?: boolean;
  hasLabels?: boolean;
  capabilities?: string;
  maxRecordCount?: number;
  parentLayerId?: number;
  subLayerIds?: number[] | null;
}

export interface ArcGisDocumentInfo {
  Title?: string;
  Author?: string;
  Comments?: string;
  Subject?: string;
  Category?: string;
  Keywords?: string;
  title?: string;
  author?: string;
  comments?: string;
  subject?: string;
  category?: string;
  keywords?: string;
}

export interface ArcGisServiceInfo {
  name?: string;
  type?: string;
  currentVersion?: number;
  serviceDescription?: string;
  description?: string;
  copyrightText?: string;
  capabilities?: string;
  maxRecordCount?: number;
  supportedQueryFormats?: string;
  hasVersionedData?: boolean;
  supportsDisconnectedEditing?: boolean;
  hasStaticData?: boolean;
  hasAttachments?: boolean;
  supportsRollbackOnFailure?: boolean;
  lastModified?: string;
  geometryType?: string;
  displayField?: string;
  typeIdField?: string;
  objectIdField?: string;
  hasZ?: boolean;
  hasM?: boolean;
  extent?: ArcGisExtent;
  initialExtent?: ArcGisExtent;
  fullExtent?: ArcGisExtent;
  spatialReference?: ArcGisSpatialReference;
  fields?: ArcGisField[];
  layers?: ArcGisLayerSummary[];
  tables?: ArcGisLayerSummary[];
  relationships?: unknown[];
  indexes?: unknown[];
  documentInfo?: ArcGisDocumentInfo;
  totalFeatures?: number;
  status?: number;
  url?: string;
  error?: ArcGisError;
}

export interface ArcGisServicesDirectoryEntry {
  name: string;
  type: string;
  url?: string;
}

export interface ArcGisServicesDirectoryResponse {
  currentVersion?: number;
  folders?: string[];
  services?: ArcGisServicesDirectoryEntry[];
}

export interface ArcGisPortalSelfResponse {
  id?: string;
  name?: string;
  services?: ArcGisServicesDirectoryEntry[];
  [key: string]: unknown;
}

export interface ArcGisPortalSearchResult {
  id?: string;
  title: string;
  type?: string;
  url: string;
  owner?: string;
  tags?: string[];
  access?: string;
  created?: number;
  modified?: number;
}

export interface ArcGisPortalSearchResponse {
  total?: number;
  start?: number;
  num?: number;
  nextStart?: number;
  results?: ArcGisPortalSearchResult[];
}

/**
 * Legacy alias retained for schema/provider sync tables that previously
 * referenced `ServiceInfo`. New code should prefer the more specific
 * `ArcGisServicesDirectoryEntry` or `ArcGisServiceInfo` types.
 */
export interface ServiceInfo {
  name: string;
  type: string;
  url: string;
  description?: string;
  capabilities?: string;
  maxRecordCount?: number;
  layers?: Array<{
    id: number;
    name: string;
    type: string;
    geometryType: string;
  }>;
  totalFeatures?: number;
  lastUpdate?: string;
  updateFrequency?: string;
  copyrightText?: string;
  credits?: string;
  status?: number;
  tags?: string[];
}

/**
 * Narrow a caught error down to a string message without losing type safety.
 */
export function errorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return String(error);
}
