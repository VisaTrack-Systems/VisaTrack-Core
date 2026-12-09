/**
 * API Client: TypeScript type definitions and API client functions.
 * Provides strongly-typed interfaces for all backend API endpoints and data structures.
 */

export type DashboardOverview = {
  stats: {
    organizations: number;
    users: number;
    active_cases: number;
    completed_cases: number;
  };
  recent_cases: Array<{
    id: string;
    case_number: string;
    case_type: string;
    status: string;
    priority: string;
    client_name: string;
  }>;
  upcoming_milestones: Array<{
    id: string;
    case_id: string;
    case_number: string;
    name: string;
    due_date: string | null;
    status: string;
  }>;
};

export type CaseListItem = {
  id: string;
  organization_id: string;
  case_number: string;
  case_type: string;
  status: string;
  priority: string;
  is_flagged?: boolean;
  client_name: string;
  primary_lawyer_name: string | null;
  target_filing_date: string | null;
  created_at: string;
  updated_at?: string | null;
};

export type ClientCaseListItem = {
  id: string;
  case_number: string;
  case_type: string;
  status: string;
  priority: string;
  primary_lawyer_name: string | null;
  target_filing_date: string | null;
  created_at: string;
};

export type CreateCaseInput = {
  organization_id: string;
  client_id: string;
  primary_lawyer_id?: string | null;
  case_number?: string | null;
  case_type: string;
  status?: string;
  priority?: string;
  target_filing_date?: string | null;
  description?: string | null;
  internal_notes?: string | null;
};

export type LawyerCaseCreateInput = {
  client_user_id: string;
  case_type: string;
  priority?: string;
  target_filing_date?: string | null;
  description?: string | null;
};

export type InviteClientInput = {
  email: string;
  first_name: string;
  last_name: string;
  relationship_type?: string;
};

export type InviteClientResponse = {
  case_number: string;
  client_email: string;
  invited_user_id: string;
  invitation_url: string;
};

export type LawyerClientCreateInput = {
  email: string;
  first_name: string;
  last_name: string;
  send_invite?: boolean;
};

export type LawyerClientCreateResponse = {
  user_id: string;
  email: string;
  full_name: string;
  status: string;
  organization_name: string;
  invitation_url: string | null;
};

export type OrganizationListItem = {
  id: string;
  name: string;
  slug: string;
  contact_email: string;
  subscription_status: string;
  created_at: string;
};

export type UserListItem = {
  id: string;
  email: string;
  full_name: string;
  status: string;
  organization_id: string | null;
  created_at: string;
  roles: string[];
};

export type AdminOverview = {
  stats: {
    organizations: number;
    users: number;
    active_users: number;
    active_cases: number;
    completed_cases: number;
  };
  recent_organizations: Array<{
    id: string;
    name: string;
    slug: string;
    contact_email: string;
    subscription_status: string;
    created_at: string;
  }>;
  recent_users: Array<{
    id: string;
    organization_id: string | null;
    email: string;
    full_name: string;
    status: string;
    created_at: string;
  }>;
  recent_cases: Array<{
    id: string;
    case_number: string;
    case_type: string;
    status: string;
    priority: string;
    client_name: string;
    created_at: string;
  }>;
};

export type AdminRoleItem = {
  id: string;
  organization_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  is_system: boolean;
  permissions: string[];
};

export type AdminCreateOrganizationInput = {
  name: string;
  contact_email: string;
  slug: string;
  subscription_tier?: string;
  subscription_status?: string;
};

export type AdminCreateUserInput = {
  organization_id: string;
  email: string;
  first_name: string;
  last_name: string;
  password?: string;
  status?: string;
  role_slug?: string;
};

export type AdminCreateUserResult = UserListItem & {
  invitation_url: string | null;
};

export type VerifyInvitationResult = {
  email: string;
  full_name: string;
  organization_id: string;
  organization_slug: string;
  expires_at: string;
};

export type AcceptInvitationResult = {
  message: string;
  email: string;
  organization_id: string;
};

export type AdminOperations = {
  organization_id: string;
  unassigned_cases: Array<{
    case_id: string;
    case_number: string;
    case_type: string;
    status: string;
    priority: string;
    created_at: string;
    days_open: number;
    primary_lawyer_id: string | null;
    primary_lawyer_name: string | null;
  }>;
  aging_cases: Array<{
    case_id: string;
    case_number: string;
    case_type: string;
    status: string;
    priority: string;
    created_at: string;
    days_open: number;
    primary_lawyer_id: string | null;
    primary_lawyer_name: string | null;
  }>;
  lawyer_workload: Array<{
    lawyer_user_id: string;
    full_name: string;
    active_cases: number;
  }>;
  invitations: Array<{
    invitation_id: string;
    user_id: string;
    email: string;
    role_slug: string;
    created_at: string;
    expires_at: string;
    status: string;
    invited_by_name: string | null;
  }>;
};

export type AdminCaseAssignmentInput = {
  lawyer_user_id: string | null;
};

export type AdminCaseAssignmentResult = {
  case_id: string;
  case_number: string;
  primary_lawyer_id: string | null;
  primary_lawyer_name: string | null;
};

export type MilestoneSummary = {
  id: string;
  name: string;
  status: string;
  due_date: string | null;
  completion_percentage: number;
};

export type CaseSummary = {
  id: string;
  case_number: string;
  case_type: string;
  status: string;
  priority: string;
  client_name: string;
  primary_lawyer_name: string | null;
  target_filing_date: string | null;
  estimated_completion_from: string | null;
  estimated_completion_to: string | null;
  description: string | null;
  milestones: MilestoneSummary[];
};

export type CaseWorkspace = {
  case: {
    id: string;
    case_number: string;
    case_type: string;
    status: string;
    priority: string;
    client_id: string;
    client_name: string;
    primary_lawyer_name: string | null;
    start_date: string | null;
    target_filing_date: string | null;
    estimated_completion_from: string | null;
    estimated_completion_to: string | null;
    completion_confidence: number | null;
    progress_percent: number;
    description: string | null;
    internal_notes: string | null;
    client_notes: string | null;
  };
  document_suites: Array<{
    id: string;
    name: string;
    reason: string;
    recommended: boolean;
    documents: Array<{
      id: string;
      name: string;
      required: boolean;
      status: string;
      due_date: string | null;
      uploaded_at: string | null;
      instructions: string | null;
      client_note?: string | null;
      rejection_note?: string | null;
      file_name: string | null;
      latest_case_document_id: string | null;
      can_download: boolean;
    }>;
  }>;
  documents: Array<{
    id: string;
    name: string;
    required: boolean;
    status: string;
    due_date: string | null;
    uploaded_at: string | null;
    instructions: string | null;
    client_note?: string | null;
    rejection_note?: string | null;
    file_name: string | null;
    latest_case_document_id: string | null;
    can_download: boolean;
  }>;
  milestones: Array<{
    id: string;
    name: string;
    description: string | null;
    status: string;
    due_date: string | null;
    completion_percentage: number;
    client_visible: boolean;
    dependencies: string[];
    completed_at: string | null;
  }>;
  payment_items: Array<{
    id: string;
    description: string;
    amount: number;
    subtotal?: number;
    tax_amount?: number;
    amount_paid: number;
    amount_due: number;
    status: string;
    due_date: string | null;
    paid_date: string | null;
    invoice_number: string | null;
  }>;
  reminders: Array<{
    id: string;
    sender_name: string;
    title: string;
    body: string;
    sent_at: string | null;
    read_at: string | null;
    acknowledged_at: string | null;
  }>;
  appointments: Array<{
    title: string;
    date: string;
    time: string;
    appointment_type: string;
  }>;
  billing_summary: {
    total_fees: number;
    fees_before_tax?: number;
    tax?: number;
    paid: number;
    remaining: number;
    next_payment: string | null;
    payment_method: string | null;
  };
  assignments: Array<{
    id: string;
    member_name: string;
    role: string;
    assigned_at: string;
  }>;
  portal_permissions: CasePortalPermissions;
};

export type CasePortalPermissions = {
  show_case_status_progress: boolean;
  show_milestone_details: boolean;
  show_document_requirements: boolean;
  portal_access: 'full_access' | 'limited_access' | 'read_only' | 'disabled';
  document_upload: 'enabled' | 'disabled';
  reminders: 'enabled' | 'disabled';
};

export type CaseCustomDocumentSuiteCreateInput = {
  name: string;
  description?: string | null;
};

export type CaseDocumentStatus =
  | 'requested'
  | 'received'
  | 'accepted'
  | 'rejected'
  | 'not_requested';

export type CaseDetailsUpdateInput = {
  case_type: string;
  priority: string;
  status: string;
  target_filing_date: string | null;
  description: string | null;
  internal_notes: string | null;
};

export type CaseDetailsUpdateResponse = {
  case_number: string;
  case_type: string;
  priority: string;
  status: string;
  target_filing_date: string | null;
  description: string | null;
  internal_notes: string | null;
  updated_at: string;
};

export type CaseClientNotesResponse = {
  case_number: string;
  client_notes: string | null;
  updated_at: string;
};

export type CaseMilestoneCreateInput = {
  name: string;
  description?: string | null;
  due_date?: string | null;
  status?: string;
  client_visible?: boolean;
};

export type CaseMilestoneUpdateInput = {
  name?: string;
  description?: string | null;
  due_date?: string | null;
  status?: string;
  client_visible?: boolean;
};

export type CaseReminderCreateInput = {
  title: string;
  body: string;
  send_email_notification?: boolean;
  visible_to_client?: boolean;
};

export type CaseCustomDocumentCreateInput = {
  name: string;
  suite_id?: string | null;
  required: boolean;
  due_date?: string | null;
  instructions?: string | null;
};

export type CaseDocumentRenameInput = {
  name: string;
};

export type CaseDocumentRenameResponse = {
  document_id: string;
  name: string;
};

export type CaseDocumentUploadInitiateInput = {
  file_name: string;
  file_type: string;
  file_size_bytes: number;
};

export type CaseDocumentUploadInitiateResponse = {
  document_id: string;
  upload_url: string;
  upload_method: 'POST';
  upload_fields: Record<string, string>;
  storage_key: string;
  expires_in_seconds: number;
  max_upload_bytes: number;
};

export type CaseDocumentUploadCompleteInput = {
  storage_key: string;
  file_name: string;
  file_type: string;
  file_size_bytes: number;
  file_hash?: string | null;
  issue_date?: string | null;
  expiry_date?: string | null;
  client_note?: string | null;
};

export type CaseDocumentDownloadResponse = {
  document_id: string;
  case_document_id: string;
  file_name: string;
  download_url: string;
  expires_in_seconds: number;
};

export type CaseDocumentViewResponse = {
  document_id: string;
  case_document_id: string;
  file_name: string;
  view_url: string;
  expires_in_seconds: number;
};

export type AiProvider = 'openai' | 'anthropic';

export type AiProviderConnection = {
  provider: AiProvider;
  key_hint: string;
  selected_model: string | null;
  last_verified_at: string | null;
  data_processing_acknowledged_at: string;
  acknowledgement_version: string;
};

export type AiProviderModels = {
  provider: AiProvider;
  models: string[];
  selected_model: string | null;
  recommended_model: string | null;
  form_drafts_enabled: boolean;
};

export type AiCitation = {
  source_id: string;
  case_document_id: string;
  document_name: string;
  page_number: number | null;
  excerpt: string;
};

export type AiChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations: AiCitation[];
  provider: AiProvider | null;
  requested_model: string | null;
  model: string | null;
  prompt_version: string | null;
  finish_reason: string | null;
  created_at: string;
};

export type AiChat = {
  id: string;
  case_id: string;
  title: string;
  created_at: string;
  updated_at: string;
  messages: AiChatMessage[];
};

export type AiFormDraft = {
  id: string;
  source_document_id: string | null;
  file_name: string;
  download_url: string;
  expires_in_seconds: number;
  provider: AiProvider;
  requested_model: string;
  model: string;
  prompt_version: string;
  finish_reason: string | null;
  source_sha256: string;
  populated_fields: string[];
  unresolved_fields: string[];
  unsupported_fields: string[];
  field_evidence: Record<string, { value: string; sources: string[] }>;
  citations: AiCitation[];
  warning: string;
  created_at: string;
};

export type AiFormDraftSummary = {
  id: string;
  source_document_id: string | null;
  file_name: string;
  provider: AiProvider;
  requested_model: string;
  model: string;
  prompt_version: string;
  source_sha256: string;
  status: 'draft' | 'reviewed' | 'superseded';
  unresolved_fields: string[];
  unsupported_fields: string[];
  reviewed_by: string | null;
  reviewed_at: string | null;
  review_note: string | null;
  adobe_validation_completed: boolean;
  created_at: string;
};

export type AiFormDraftDownload = {
  id: string;
  file_name: string;
  download_url: string;
  expires_in_seconds: number;
};

export type InvoiceCreateInput = {
  due_date: string;
  tax_rate: number;
  notes?: string | null;
  terms?: string | null;
  items: Array<{
    description: string;
    quantity: number;
    unit_price: number;
    category?: string | null;
  }>;
};

export type Invoice = {
  id: string;
  invoice_number: string;
  status: string;
  subtotal: number | string;
  tax_rate: number | string;
  tax_amount: number | string;
  total_amount: number | string;
  amount_paid: number | string;
  amount_due: number | string;
  currency: string;
  issue_date: string;
  due_date: string;
};

export type CheckoutSession = {
  payment_id: string;
  checkout_url: string;
  expires_at: string;
};

export type AuthLoginInput = {
  organization_slug: string;
  email: string;
  password: string;
  mfa_code?: string;
};

export type AuthTokenResponse = {
  access_token: string;
  token_type: string;
  expires_in_seconds: number;
};

export type MfaEnrollment = {
  secret: string;
  provisioning_uri: string;
};

export type BrowserSession = {
  id: string;
  active_role: string;
  user_agent: string | null;
  created_at: string;
  last_seen_at: string;
  expires_at: string;
  current: boolean;
};

export type CurrentUser = {
  id: string;
  organization_id: string;
  email: string;
  full_name: string;
  status: string;
  roles: string[];
  active_role: string;
  onboarding_required: boolean;
  last_login_at: string | null;
};

export type SwitchActiveRoleResponse = {
  access_token: string;
  token_type: string;
  expires_in_seconds: number;
  active_role: string;
  roles: string[];
};

export type CurrentUserSettings = {
  id: string;
  organization_id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string | null;
  avatar_url: string | null;
  email_verified: boolean;
  phone_verified: boolean;
  mfa_enabled: boolean;
  timezone: string;
  locale: string;
  status: string;
};

export type UpdateCurrentUserSettingsInput = {
  email: string;
  first_name: string;
  last_name: string;
  phone: string | null;
  avatar_url: string | null;
  mfa_enabled?: boolean;
  timezone: string;
  locale: string;
};

export type SubmitBugReportInput = {
  title: string;
  details: string;
  channel: 'email' | 'github';
  context: {
    path: string;
    origin: string;
    reported_at_utc: string;
    screenshot_captured_at: string | null;
  };
  screenshot?: {
    filename: string;
    content_type: string;
    base64_content: string;
  } | null;
};

// With NEXT_PUBLIC_API_PROXY=true the browser calls this site's own /api/v1 path, which
// next.config.ts rewrites to the backend. That keeps the httpOnly refresh cookie first-party
// when the frontend and backend live on different sites (e.g. two *.up.railway.app services),
// where a SameSite=Lax cookie would never be sent and every reload would log the user out.
const useApiProxy = process.env.NEXT_PUBLIC_API_PROXY === 'true';
const baseUrl = useApiProxy
  ? ''
  : (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000').replace(/\/$/, '');
let inMemoryAccessToken: string | null = null;
let refreshPromise: Promise<boolean> | null = null;

type RequestOptions = {
  includeAuth?: boolean;
  retryAuth?: boolean;
};

type BlobResponse = {
  blob: Blob;
  filename: string | null;
};

function readStoredAccessToken(): string | null {
  return inMemoryAccessToken;
}

export function getAccessToken(): string | null {
  return readStoredAccessToken();
}

export function setAccessToken(token: string): void {
  inMemoryAccessToken = token;
}

export function clearAccessToken(): void {
  inMemoryAccessToken = null;
  if (typeof window !== 'undefined') {
    // Remove tokens persisted by older releases during the secure-session migration.
    window.localStorage.removeItem('visatrack.access_token');
  }
}

async function refreshAccessToken(): Promise<boolean> {
  if (refreshPromise) {
    return refreshPromise;
  }
  refreshPromise = (async () => {
    const response = await fetch(`${baseUrl}/api/v1/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) {
      clearAccessToken();
      return false;
    }
    const token = (await response.json()) as AuthTokenResponse;
    setAccessToken(token.access_token);
    return true;
  })().finally(() => {
    refreshPromise = null;
  });
  return refreshPromise;
}

async function parseErrorDetail(response: Response): Promise<string> {
  try {
    const payload = (await response.json()) as {
      detail?:
        | string
        | Array<{ loc?: Array<string | number>; msg?: string; type?: string }>
        | Record<string, unknown>;
    };

    if (!payload.detail) {
      return '';
    }

    if (typeof payload.detail === 'string') {
      return ` - ${payload.detail}`;
    }

    if (Array.isArray(payload.detail)) {
      const messages = payload.detail
        .map((issue) => {
          const location = Array.isArray(issue.loc)
            ? issue.loc
                .filter((part) => part !== 'body')
                .map((part) => String(part))
                .join('.')
            : '';
          const message = issue.msg?.trim() || 'Invalid value';
          return location ? `${location}: ${message}` : message;
        })
        .filter(Boolean);

      if (messages.length > 0) {
        return ` - ${messages.join('; ')}`;
      }
    }

    if (typeof payload.detail === 'object') {
      return ` - ${JSON.stringify(payload.detail)}`;
    }

    return '';
  } catch {
    return '';
  }
}

async function requestJson<T>(
  path: string,
  init: RequestInit = {},
  options: RequestOptions = { includeAuth: true }
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json');

  if (options.includeAuth !== false) {
    const token = readStoredAccessToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers,
    credentials: 'include',
    cache: 'no-store',
  });

  if (
    response.status === 401 &&
    options.includeAuth !== false &&
    options.retryAuth !== false &&
    (await refreshAccessToken())
  ) {
    return requestJson<T>(path, init, { ...options, retryAuth: false });
  }

  if (!response.ok) {
    const detail = await parseErrorDetail(response);
    throw new Error(`Request failed: ${response.status}${detail}`);
  }

  return (await response.json()) as T;
}

async function requestVoid(
  path: string,
  init: RequestInit = {},
  options: RequestOptions = { includeAuth: true }
): Promise<void> {
  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json');

  if (options.includeAuth !== false) {
    const token = readStoredAccessToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers,
    credentials: 'include',
    cache: 'no-store',
  });

  if (
    response.status === 401 &&
    options.includeAuth !== false &&
    options.retryAuth !== false &&
    (await refreshAccessToken())
  ) {
    return requestVoid(path, init, { ...options, retryAuth: false });
  }

  if (!response.ok) {
    const detail = await parseErrorDetail(response);
    throw new Error(`Request failed: ${response.status}${detail}`);
  }
}

async function requestBlob(
  path: string,
  init: RequestInit = {},
  options: RequestOptions = { includeAuth: true }
): Promise<BlobResponse> {
  const headers = new Headers(init.headers);

  if (options.includeAuth !== false) {
    const token = readStoredAccessToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers,
    credentials: 'include',
    cache: 'no-store',
  });

  if (
    response.status === 401 &&
    options.includeAuth !== false &&
    options.retryAuth !== false &&
    (await refreshAccessToken())
  ) {
    return requestBlob(path, init, { ...options, retryAuth: false });
  }

  if (!response.ok) {
    const detail = await parseErrorDetail(response);
    throw new Error(`Request failed: ${response.status}${detail}`);
  }

  const disposition = response.headers.get('Content-Disposition');
  const filenameMatch = disposition?.match(/filename="([^"]+)"/i);

  return {
    blob: await response.blob(),
    filename: filenameMatch?.[1] ?? null,
  };
}

export async function login(input: AuthLoginInput): Promise<AuthTokenResponse> {
  const token = await requestJson<AuthTokenResponse>(
    '/api/v1/auth/login',
    {
      method: 'POST',
      body: JSON.stringify(input),
    },
    { includeAuth: false }
  );
  setAccessToken(token.access_token);
  return token;
}

export async function logout(): Promise<void> {
  try {
    await requestVoid('/api/v1/auth/logout', { method: 'POST' });
  } finally {
    clearAccessToken();
  }
}

export async function beginMfaEnrollment(currentPassword: string): Promise<MfaEnrollment> {
  return requestJson<MfaEnrollment>('/api/v1/auth/mfa/enroll', {
    method: 'POST',
    body: JSON.stringify({ current_password: currentPassword }),
  });
}

export async function verifyMfaEnrollment(code: string): Promise<string[]> {
  const result = await requestJson<{ recovery_codes: string[] }>('/api/v1/auth/mfa/verify', {
    method: 'POST',
    body: JSON.stringify({ code }),
  });
  return result.recovery_codes;
}

export async function disableMfa(currentPassword: string, code: string): Promise<void> {
  await requestVoid('/api/v1/auth/mfa/disable', {
    method: 'POST',
    body: JSON.stringify({ current_password: currentPassword, code }),
  });
  clearAccessToken();
}

export async function listBrowserSessions(): Promise<BrowserSession[]> {
  return requestJson<BrowserSession[]>('/api/v1/auth/sessions');
}

export async function revokeBrowserSession(sessionId: string): Promise<void> {
  return requestVoid(`/api/v1/auth/sessions/${encodeURIComponent(sessionId)}`, {
    method: 'DELETE',
  });
}

export async function getCurrentUser(): Promise<CurrentUser> {
  return requestJson<CurrentUser>('/api/v1/auth/me');
}

export async function switchActiveRole(role: string): Promise<SwitchActiveRoleResponse> {
  const response = await requestJson<SwitchActiveRoleResponse>('/api/v1/auth/switch-role', {
    method: 'POST',
    body: JSON.stringify({ role }),
  });
  setAccessToken(response.access_token);
  return response;
}

export async function getCurrentUserSettings(): Promise<CurrentUserSettings> {
  return requestJson<CurrentUserSettings>('/api/v1/auth/me/settings');
}

export async function updateCurrentUserSettings(
  input: UpdateCurrentUserSettingsInput
): Promise<CurrentUserSettings> {
  return requestJson<CurrentUserSettings>('/api/v1/auth/me/settings', {
    method: 'PUT',
    body: JSON.stringify(input),
  });
}

export async function getDashboardOverview(): Promise<DashboardOverview> {
  return requestJson<DashboardOverview>('/api/v1/dashboard/overview');
}

export async function submitBugReport(input: SubmitBugReportInput): Promise<void> {
  return requestVoid('/api/v1/feedback/bug-report', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function createPrivacyRequest(input: {
  request_type: 'access' | 'correction' | 'deletion';
  details?: string | null;
}): Promise<{ id: string; status: string; due_at: string }> {
  return requestJson('/api/v1/privacy/requests', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function submitPublicDeletionRequest(input: {
  organization_slug: string;
  email: string;
  details?: string | null;
  confirm_deletion: true;
}): Promise<{ status: string; message: string }> {
  return requestJson(
    '/api/v1/privacy/deletion-requests',
    {
      method: 'POST',
      body: JSON.stringify(input),
    },
    { includeAuth: false }
  );
}

export async function unsubscribeFromEmails(input: {
  email: string;
  token: string;
}): Promise<{ status: string }> {
  return requestJson(
    '/api/v1/privacy/unsubscribe',
    {
      method: 'POST',
      body: JSON.stringify(input),
    },
    { includeAuth: false }
  );
}

export async function getCases(limit = 10): Promise<CaseListItem[]> {
  return requestJson<CaseListItem[]>(`/api/v1/cases?limit=${limit}`);
}

export async function createCase(input: CreateCaseInput): Promise<CaseListItem> {
  return requestJson<CaseListItem>('/api/v1/cases', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function getOrganizations(limit = 10): Promise<OrganizationListItem[]> {
  return requestJson<OrganizationListItem[]>(`/api/v1/organizations?limit=${limit}`);
}

export async function getUsers(limit = 10): Promise<UserListItem[]> {
  return requestJson<UserListItem[]>(`/api/v1/users?limit=${limit}`);
}

export async function getLawyerCases(limit = 100, offset = 0): Promise<CaseListItem[]> {
  const pagination = offset > 0 ? `&offset=${offset}` : '';
  return requestJson<CaseListItem[]>(`/api/v1/lawyer/cases?limit=${limit}${pagination}`);
}

export async function setLawyerCaseFlag(
  caseNumber: string,
  isFlagged: boolean
): Promise<{ case_number: string; is_flagged: boolean }> {
  return requestJson(`/api/v1/lawyer/cases/${encodeURIComponent(caseNumber)}/flag`, {
    method: 'PUT',
    body: JSON.stringify({ is_flagged: isFlagged }),
  });
}

export async function getLawyerClients(limit = 200, search?: string): Promise<UserListItem[]> {
  const query = search?.trim()
    ? `?limit=${limit}&search=${encodeURIComponent(search.trim())}`
    : `?limit=${limit}`;
  return requestJson<UserListItem[]>(`/api/v1/lawyer/clients${query}`);
}

export async function createLawyerCase(input: LawyerCaseCreateInput): Promise<CaseListItem> {
  return requestJson<CaseListItem>('/api/v1/lawyer/cases', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function createLawyerClient(
  input: LawyerClientCreateInput
): Promise<LawyerClientCreateResponse> {
  return requestJson<LawyerClientCreateResponse>('/api/v1/lawyer/clients', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function inviteClientToCase(
  caseNumber: string,
  input: InviteClientInput
): Promise<InviteClientResponse> {
  return requestJson<InviteClientResponse>(
    `/api/v1/lawyer/cases/${encodeURIComponent(caseNumber)}/clients/invite`,
    {
      method: 'POST',
      body: JSON.stringify(input),
    }
  );
}

export async function getClientCases(): Promise<ClientCaseListItem[]> {
  return requestJson<ClientCaseListItem[]>('/api/v1/client/cases');
}

export async function getAdminOverview(): Promise<AdminOverview> {
  return requestJson<AdminOverview>('/api/v1/admin/overview');
}

export async function getAdminOperations(organizationId?: string): Promise<AdminOperations> {
  const query = organizationId ? `?organization_id=${encodeURIComponent(organizationId)}` : '';
  return requestJson<AdminOperations>(`/api/v1/admin/operations${query}`);
}

export async function getAdminOrganizations(limit = 50): Promise<OrganizationListItem[]> {
  return requestJson<OrganizationListItem[]>(`/api/v1/admin/organizations?limit=${limit}`);
}

export async function getAdminUsers(limit = 100): Promise<UserListItem[]> {
  return requestJson<UserListItem[]>(`/api/v1/admin/users?limit=${limit}`);
}

export async function getAdminRoles(): Promise<AdminRoleItem[]> {
  return requestJson<AdminRoleItem[]>('/api/v1/admin/roles');
}

export async function createAdminOrganization(
  input: AdminCreateOrganizationInput
): Promise<OrganizationListItem> {
  return requestJson<OrganizationListItem>('/api/v1/admin/organizations', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function deleteAdminOrganization(organizationId: string): Promise<void> {
  return requestVoid(`/api/v1/admin/organizations/${encodeURIComponent(organizationId)}`, {
    method: 'DELETE',
  });
}

export async function createAdminUser(input: AdminCreateUserInput): Promise<AdminCreateUserResult> {
  return requestJson<AdminCreateUserResult>('/api/v1/admin/users', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function verifyInvitation(token: string): Promise<VerifyInvitationResult> {
  return requestJson<VerifyInvitationResult>(
    '/api/v1/auth/verify-invitation',
    {
      method: 'POST',
      body: JSON.stringify({ token }),
    },
    { includeAuth: false }
  );
}

export async function acceptInvitation(
  token: string,
  password: string,
  consents: {
    accepted_terms: boolean;
    accepted_privacy: boolean;
    age_or_guardian_consent: boolean;
  }
): Promise<AcceptInvitationResult> {
  return requestJson<AcceptInvitationResult>(
    '/api/v1/auth/accept-invitation',
    {
      method: 'POST',
      body: JSON.stringify({ token, password, ...consents }),
    },
    { includeAuth: false }
  );
}

export async function deleteAdminUser(userId: string): Promise<void> {
  return requestVoid(`/api/v1/admin/users/${encodeURIComponent(userId)}`, {
    method: 'DELETE',
  });
}

export async function assignAdminRole(userId: string, roleSlug: string): Promise<void> {
  return requestVoid(`/api/v1/admin/users/${encodeURIComponent(userId)}/roles`, {
    method: 'POST',
    body: JSON.stringify({ role_slug: roleSlug }),
  });
}

export async function removeAdminRole(userId: string, roleSlug: string): Promise<void> {
  return requestVoid(
    `/api/v1/admin/users/${encodeURIComponent(userId)}/roles/${encodeURIComponent(roleSlug)}`,
    {
      method: 'DELETE',
    }
  );
}

export async function assignAdminCaseLawyer(
  caseNumber: string,
  input: AdminCaseAssignmentInput
): Promise<AdminCaseAssignmentResult> {
  return requestJson<AdminCaseAssignmentResult>(`/api/v1/admin/cases/${encodeURIComponent(caseNumber)}/assign`, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function sendInvitationEmail(
  toEmail: string,
  recipientName: string,
  invitationUrl: string,
  organizationName?: string,
): Promise<void> {
  return requestVoid('/api/v1/admin/send-invitation-email', {
    method: 'POST',
    body: JSON.stringify({
      to_email: toEmail,
      recipient_name: recipientName,
      invitation_url: invitationUrl,
      organization_name: organizationName,
    }),
  });
}

export async function revokeAdminInvitation(invitationId: string): Promise<void> {
  return requestVoid(`/api/v1/admin/invitations/${encodeURIComponent(invitationId)}/revoke`, {
    method: 'POST',
  });
}

export async function resendAdminInvitation(invitationId: string): Promise<{ invitation_url: string }> {
  return requestJson<{ invitation_url: string }>(
    `/api/v1/admin/invitations/${encodeURIComponent(invitationId)}/resend`,
    { method: 'POST' },
  );
}

export type InvitationStyles = {
  button_color: string;
  button_label: string;
  subject: string;
  bold_org_name: boolean;
};

export async function getInvitationTemplate(): Promise<{ body: string; is_custom: boolean; styles: InvitationStyles }> {
  return requestJson<{ body: string; is_custom: boolean; styles: InvitationStyles }>('/api/v1/admin/email-templates/invitation');
}

export async function saveInvitationTemplate(body: string, styles: InvitationStyles): Promise<void> {
  return requestVoid('/api/v1/admin/email-templates/invitation', {
    method: 'PUT',
    body: JSON.stringify({ body, styles }),
  });
}

// ── Notification email templates and communication settings ─────────────────

export type NotificationTemplateKey = 'case_status_update' | 'document_request' | 'reminder';
export type BannerPosition = 'top' | 'bottom';

export type NotificationTemplate = {
  key: NotificationTemplateKey;
  label: string;
  description: string;
  body: string;
  default_body: string;
  subject: string;
  default_subject: string;
  is_custom: boolean;
  enabled: boolean;
  variables: string[];
};

export type EmailTemplatesOverview = {
  banner_position: BannerPosition;
  /** Whether invitation links can be emailed from the app. */
  invitation_enabled: boolean;
  invitation_variables: string[];
  templates: NotificationTemplate[];
};

export type LawyerCommunicationSettings = {
  banner: { file_name: string; content_type: string; url: string | null } | null;
  banner_position: BannerPosition;
  templates: Array<{
    key: NotificationTemplateKey;
    label: string;
    description: string;
    org_enabled: boolean;
    enabled: boolean;
  }>;
};

/** Reads a file as base64 (without the data: URL prefix) so it can be sent in a JSON body. */
async function fileToBase64(file: File): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = '';
  // Build the string in chunks; spreading a large array into fromCharCode overflows the stack.
  for (let start = 0; start < bytes.length; start += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(start, start + 0x8000));
  }
  return btoa(binary);
}

export async function getEmailTemplates(): Promise<EmailTemplatesOverview> {
  return requestJson<EmailTemplatesOverview>('/api/v1/admin/email-templates');
}

/** Saves a notification template. An empty body or subject resets it to the default. */
export async function saveEmailTemplate(key: NotificationTemplateKey, body: string, subject = ''): Promise<void> {
  return requestVoid(`/api/v1/admin/email-templates/${encodeURIComponent(key)}`, {
    method: 'PUT',
    body: JSON.stringify({ body, subject }),
  });
}

export async function saveEmailSettings(input: {
  banner_position: BannerPosition;
  enabled_templates: Partial<Record<NotificationTemplateKey, boolean>>;
  invitation_enabled?: boolean;
}): Promise<void> {
  return requestVoid('/api/v1/admin/email-settings', {
    method: 'PUT',
    body: JSON.stringify(input),
  });
}

export type OrganizationGeneralSettings = {
  /** Main contact email, the {organization_main_email} template variable. */
  contact_email: string;
  /** Support email, the {organization_support_email} variable. Empty means "use the main contact email". */
  support_email: string;
  /** RCIC / Law Society license number, the {license_number} variable. Empty if not set. */
  license_number: string;
  timezone: string;
  available_timezones: string[];
};

export async function getGeneralSettings(): Promise<OrganizationGeneralSettings> {
  return requestJson<OrganizationGeneralSettings>('/api/v1/admin/general-settings');
}

export async function saveGeneralSettings(input: {
  contact_email: string;
  support_email: string;
  license_number: string;
  timezone: string;
}): Promise<OrganizationGeneralSettings> {
  return requestJson<OrganizationGeneralSettings>('/api/v1/admin/general-settings', {
    method: 'PUT',
    body: JSON.stringify(input),
  });
}

/** Sends a .txt or .pdf file to the server and returns its text for use as a template body. */
export async function extractTemplateText(file: File): Promise<string> {
  const result = await requestJson<{ text: string }>('/api/v1/admin/email-templates/extract-text', {
    method: 'POST',
    body: JSON.stringify({ file_name: file.name, content_base64: await fileToBase64(file) }),
  });
  return result.text;
}

export async function getCommunicationSettings(): Promise<LawyerCommunicationSettings> {
  return requestJson<LawyerCommunicationSettings>('/api/v1/lawyer/communication-settings');
}

export async function updateCommunicationSettings(
  enabledTemplates: Partial<Record<NotificationTemplateKey, boolean>>
): Promise<LawyerCommunicationSettings> {
  return requestJson<LawyerCommunicationSettings>('/api/v1/lawyer/communication-settings', {
    method: 'PUT',
    body: JSON.stringify({ enabled_templates: enabledTemplates }),
  });
}

export async function uploadEmailBanner(file: File): Promise<LawyerCommunicationSettings> {
  return requestJson<LawyerCommunicationSettings>('/api/v1/lawyer/communication-settings/banner', {
    method: 'PUT',
    body: JSON.stringify({ file_name: file.name, content_base64: await fileToBase64(file) }),
  });
}

export async function deleteEmailBanner(): Promise<LawyerCommunicationSettings> {
  return requestJson<LawyerCommunicationSettings>('/api/v1/lawyer/communication-settings/banner', {
    method: 'DELETE',
  });
}

export async function getCaseSummaryByNumber(caseNumber: string): Promise<CaseSummary> {
  return requestJson<CaseSummary>(`/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}`);
}

export async function getCaseWorkspaceByNumber(caseNumber: string): Promise<CaseWorkspace> {
  return requestJson<CaseWorkspace>(`/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/workspace`);
}

export async function updateCaseDetails(
  caseNumber: string,
  payload: CaseDetailsUpdateInput
): Promise<CaseDetailsUpdateResponse> {
  return requestJson<CaseDetailsUpdateResponse>(`/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function updateCaseClientNotes(
  caseNumber: string,
  clientNotes: string | null
): Promise<CaseClientNotesResponse> {
  return requestJson<CaseClientNotesResponse>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/client-notes`,
    {
      method: 'PUT',
      body: JSON.stringify({ client_notes: clientNotes }),
    }
  );
}

export async function createCaseMilestone(
  caseNumber: string,
  payload: CaseMilestoneCreateInput
): Promise<CaseWorkspace['milestones'][number]> {
  return requestJson<CaseWorkspace['milestones'][number]>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/milestones`,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
}

export async function updateCaseMilestone(
  caseNumber: string,
  milestoneId: string,
  payload: CaseMilestoneUpdateInput
): Promise<CaseWorkspace['milestones'][number]> {
  return requestJson<CaseWorkspace['milestones'][number]>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/milestones/${encodeURIComponent(milestoneId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }
  );
}

export async function deleteCaseMilestone(caseNumber: string, milestoneId: string): Promise<void> {
  return requestVoid(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/milestones/${encodeURIComponent(milestoneId)}`,
    {
      method: 'DELETE',
    }
  );
}

/** Emails the client one Document Request listing every outstanding (requested or rejected) document. */
export async function sendDocumentRequestEmail(
  caseNumber: string
): Promise<{ sent: boolean; document_names: string[] }> {
  return requestJson<{ sent: boolean; document_names: string[] }>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/documents/request-email`,
    { method: 'POST' }
  );
}

export async function createCaseReminder(
  caseNumber: string,
  payload: CaseReminderCreateInput
): Promise<CaseWorkspace['reminders'][number]> {
  return requestJson<CaseWorkspace['reminders'][number]>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/reminders`,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
}

export async function markCaseReminderRead(
  caseNumber: string,
  reminderId: string
): Promise<CaseWorkspace['reminders'][number]> {
  return requestJson<CaseWorkspace['reminders'][number]>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/reminders/${encodeURIComponent(reminderId)}/read`,
    { method: 'POST' }
  );
}

export async function acknowledgeCaseReminder(
  caseNumber: string,
  reminderId: string
): Promise<CaseWorkspace['reminders'][number]> {
  return requestJson<CaseWorkspace['reminders'][number]>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/reminders/${encodeURIComponent(reminderId)}/acknowledge`,
    { method: 'POST' }
  );
}

export async function listAiProviderConnections(): Promise<AiProviderConnection[]> {
  return requestJson<AiProviderConnection[]>('/api/v1/ai/providers');
}

export async function connectAiProvider(input: {
  provider: AiProvider;
  api_key: string;
  selected_model?: string | null;
  data_processing_acknowledged: boolean;
  current_password: string;
  mfa_code?: string | null;
}): Promise<AiProviderConnection> {
  return requestJson<AiProviderConnection>('/api/v1/ai/providers', {
    method: 'PUT',
    body: JSON.stringify(input),
  });
}

export async function getAiProviderModels(provider: AiProvider): Promise<AiProviderModels> {
  return requestJson<AiProviderModels>(
    `/api/v1/ai/providers/${encodeURIComponent(provider)}/models`
  );
}

export async function selectAiProviderModel(
  provider: AiProvider,
  selectedModel: string
): Promise<AiProviderConnection> {
  return requestJson<AiProviderConnection>(
    `/api/v1/ai/providers/${encodeURIComponent(provider)}/model`,
    {
      method: 'PUT',
      body: JSON.stringify({ selected_model: selectedModel }),
    }
  );
}

export async function disconnectAiProvider(provider: AiProvider): Promise<void> {
  return requestVoid(`/api/v1/ai/providers/${encodeURIComponent(provider)}`, {
    method: 'DELETE',
  });
}

export async function indexCaseForAi(caseNumber: string): Promise<{ queued_documents: number }> {
  return requestJson<{ queued_documents: number }>(
    `/api/v1/ai/cases/${encodeURIComponent(caseNumber)}/index`,
    { method: 'POST' }
  );
}

export async function listCaseAiChats(caseNumber: string): Promise<AiChat[]> {
  return requestJson<AiChat[]>(
    `/api/v1/ai/cases/${encodeURIComponent(caseNumber)}/chats`
  );
}

export async function createCaseAiChat(caseNumber: string, title: string): Promise<AiChat> {
  return requestJson<AiChat>(
    `/api/v1/ai/cases/${encodeURIComponent(caseNumber)}/chats`,
    {
      method: 'POST',
      body: JSON.stringify({ title }),
    }
  );
}

export async function getAiChat(chatId: string): Promise<AiChat> {
  return requestJson<AiChat>(`/api/v1/ai/chats/${encodeURIComponent(chatId)}`);
}

export async function deleteAiChat(chatId: string): Promise<void> {
  return requestVoid(`/api/v1/ai/chats/${encodeURIComponent(chatId)}`, {
    method: 'DELETE',
  });
}

export async function sendAiChatMessage(
  chatId: string,
  content: string,
  provider: AiProvider,
  idempotencyKey = crypto.randomUUID()
): Promise<AiChatMessage> {
  return requestJson<AiChatMessage>(
    `/api/v1/ai/chats/${encodeURIComponent(chatId)}/messages`,
    {
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey },
      body: JSON.stringify({ content, provider }),
    }
  );
}

export async function createAiFormDraft(
  caseNumber: string,
  sourceDocumentId: string,
  provider: AiProvider,
  instructions?: string | null,
  idempotencyKey = crypto.randomUUID()
): Promise<AiFormDraft> {
  return requestJson<AiFormDraft>(
    `/api/v1/ai/cases/${encodeURIComponent(caseNumber)}/form-drafts`,
    {
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey },
      body: JSON.stringify({
        source_document_id: sourceDocumentId,
        provider,
        instructions: instructions ?? null,
      }),
    }
  );
}

export async function listAiFormDrafts(
  caseNumber: string
): Promise<AiFormDraftSummary[]> {
  return requestJson<AiFormDraftSummary[]>(
    `/api/v1/ai/cases/${encodeURIComponent(caseNumber)}/form-drafts`
  );
}

export async function downloadAiFormDraft(
  caseNumber: string,
  draftId: string
): Promise<AiFormDraftDownload> {
  return requestJson<AiFormDraftDownload>(
    `/api/v1/ai/cases/${encodeURIComponent(caseNumber)}/form-drafts/${encodeURIComponent(draftId)}/download`
  );
}

export async function reviewAiFormDraft(
  caseNumber: string,
  draftId: string,
  input: {
    status: 'reviewed' | 'superseded';
    review_note: string;
    adobe_validation_completed: boolean;
  }
): Promise<AiFormDraftSummary> {
  return requestJson<AiFormDraftSummary>(
    `/api/v1/ai/cases/${encodeURIComponent(caseNumber)}/form-drafts/${encodeURIComponent(draftId)}`,
    { method: 'PATCH', body: JSON.stringify(input) }
  );
}

export async function createCaseInvoice(
  caseNumber: string,
  payload: InvoiceCreateInput,
  idempotencyKey: string
): Promise<Invoice> {
  return requestJson<Invoice>(
    `/api/v1/billing/cases/${encodeURIComponent(caseNumber)}/invoices`,
    {
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey },
      body: JSON.stringify(payload),
    }
  );
}

export async function createInvoiceCheckoutSession(
  invoiceId: string,
  idempotencyKey: string
): Promise<CheckoutSession> {
  return requestJson<CheckoutSession>(
    `/api/v1/billing/invoices/${encodeURIComponent(invoiceId)}/checkout-session`,
    {
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey },
    }
  );
}

export async function createCaseCustomDocument(
  caseNumber: string,
  payload: CaseCustomDocumentCreateInput
): Promise<CaseWorkspace['documents'][number]> {
  return requestJson<CaseWorkspace['documents'][number]>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/documents/custom`,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
}

export async function renameCaseDocument(
  caseNumber: string,
  documentId: string,
  payload: CaseDocumentRenameInput
): Promise<CaseDocumentRenameResponse> {
  return requestJson<CaseDocumentRenameResponse>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/documents/${encodeURIComponent(documentId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }
  );
}

export async function deleteCaseDocument(caseNumber: string, documentId: string): Promise<void> {
  return requestVoid(`/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/documents/${encodeURIComponent(documentId)}`, {
    method: 'DELETE',
  });
}

export async function updateCasePortalPermissions(
  caseNumber: string,
  permissions: CasePortalPermissions
): Promise<CasePortalPermissions> {
  return requestJson<CasePortalPermissions>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/permissions`,
    {
      method: 'PUT',
      body: JSON.stringify(permissions),
    }
  );
}

export async function createCaseCustomDocumentSuite(
  caseNumber: string,
  input: CaseCustomDocumentSuiteCreateInput
): Promise<CaseWorkspace['document_suites'][number]> {
  return requestJson<CaseWorkspace['document_suites'][number]>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/custom-document-suites`,
    {
      method: 'POST',
      body: JSON.stringify(input),
    }
  );
}

export async function updateCaseDocumentStatus(
  caseNumber: string,
  documentId: string,
  status: CaseDocumentStatus,
  rejectionNote?: string | null
): Promise<{ document_id: string; status: CaseDocumentStatus; rejection_note?: string | null }> {
  return requestJson<{ document_id: string; status: CaseDocumentStatus; rejection_note?: string | null }>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/documents/${encodeURIComponent(documentId)}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status, rejection_note: rejectionNote ?? null }),
    }
  );
}

export async function initiateCaseDocumentUpload(
  caseNumber: string,
  documentId: string,
  payload: CaseDocumentUploadInitiateInput
): Promise<CaseDocumentUploadInitiateResponse> {
  return requestJson<CaseDocumentUploadInitiateResponse>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/documents/${encodeURIComponent(documentId)}/upload-initiate`,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
}

export async function completeCaseDocumentUpload(
  caseNumber: string,
  documentId: string,
  payload: CaseDocumentUploadCompleteInput
): Promise<CaseWorkspace['documents'][number]> {
  return requestJson<CaseWorkspace['documents'][number]>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/documents/${encodeURIComponent(documentId)}/upload-complete`,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
}

export async function deleteClientUploadedDocument(
  caseNumber: string,
  documentId: string
): Promise<void> {
  return requestVoid(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/documents/${encodeURIComponent(documentId)}/uploaded-file`,
    {
      method: 'DELETE',
    }
  );
}

export async function getCaseDocumentViewUrl(
  caseNumber: string,
  documentId: string
): Promise<CaseDocumentViewResponse> {
  return requestJson<CaseDocumentViewResponse>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/documents/${encodeURIComponent(documentId)}/view-url`
  );
}

export async function getCaseDocumentDownloadUrl(
  caseNumber: string,
  documentId: string
): Promise<CaseDocumentDownloadResponse> {
  return requestJson<CaseDocumentDownloadResponse>(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/documents/${encodeURIComponent(documentId)}/download-url`
  );
}

export async function downloadCaseDocumentsArchive(
  caseNumber: string
): Promise<BlobResponse> {
  return requestBlob(
    `/api/v1/cases/by-number/${encodeURIComponent(caseNumber)}/documents/download-all`
  );
}
