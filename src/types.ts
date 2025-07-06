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
