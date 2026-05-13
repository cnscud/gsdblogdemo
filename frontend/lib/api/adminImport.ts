import { apiRequest } from './client';

export interface AdminImportRequest {
  filename: string;
  frontmatter: Record<string, unknown>;
  markdownContent: string;
  existingSlugs: string[];
  existingTitles: string[];
  publishOnImport: boolean;
  autoCreateCategories: boolean;
}

export interface AdminImportResult {
  successCount: number;
  skippedCount: number;
  failedCount: number;
  conflicts: string[];
  placeholderFilledItems: string[];
  payload: Record<string, unknown>;
}

export function importMarkdown(payload: AdminImportRequest) {
  return apiRequest<AdminImportResult>('/api/admin/import/markdown', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
