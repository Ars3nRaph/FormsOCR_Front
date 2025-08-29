
export interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  subscription_tier: SubscriptionTier;
  created_at: string;
  updated_at: string;
}

export type SubscriptionTier = "free" | "niv1" | "niv2" | "pro";

export interface SubscriptionLimits {
  projects: number;
  templates: number;
  batch_size: number;
  monthly_documents: number;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  template_url?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  template_count: number;
  documents_processed: number;
}

export interface Template {
  id: string;
  name: string;
  project_id: string;
  pdf_url?: string;
  page_scale: number;
  work_zone?: WorkZone;
  rois: ROI[];
  created_at: string;
  updated_at: string;
}

export interface WorkZone {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ROI {
  id: string;
  name: string;
  type: ROIType;
  category: ROICategory;
  x: number;
  y: number;
  width: number;
  height: number;
  regex_pattern?: string;
  regex_options?: string[];
  template_id: string;
}

export type ROIType = "text" | "number" | "date" | "email" | "phone" | "custom";

export type ROICategory = "personal" | "address" | "financial" | "medical" | "legal" | "other";

export interface DocumentBatch {
  id: string;
  name: string;
  project_id: string;
  template_id: string;
  status: BatchStatus;
  total_documents: number;
  processed_documents: number;
  failed_documents: number;
  created_at: string;
  updated_at: string;
  results_csv_url?: string;
}

export type BatchStatus = "pending" | "processing" | "completed" | "failed" | "cancelled";

export interface ProcessedDocument {
  id: string;
  batch_id: string;
  original_filename: string;
  pdf_url: string;
  status: "pending" | "processing" | "completed" | "failed";
  extracted_data: Record<string, string | null>;
  confidence_scores: Record<string, number>;
  processing_time_ms?: number;
  error_message?: string;
  created_at: string;
  updated_at: string;
}

export interface OCRResult {
  roi_id: string;
  extracted_text: string;
  confidence: number;
  bbox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}