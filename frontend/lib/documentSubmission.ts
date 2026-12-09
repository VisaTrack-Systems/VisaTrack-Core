export function securityScanLabel(status: string): string | null {
  if (status === 'scanning') return 'Submitted · Security scan pending';
  if (status === 'scan_failed') return 'Submitted · Security scan failed';
  return null;
}

export function unavailableFileMessage(document?: { latest_case_document_id: string | null }): string {
  return document?.latest_case_document_id
    ? 'Submitted file is unavailable for viewing or download'
    : 'No file uploaded yet';
}
