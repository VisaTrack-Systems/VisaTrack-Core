/** DocumentsSection: Configuration section for Documents settings and options. */

import { useState } from 'react';

import { ChevronDown, ChevronRight, Download, Edit2, Eye, FolderPlus, Mail, Plus, Send, StickyNote, Trash2, Upload, X } from 'lucide-react';

import { securityScanLabel, unavailableFileMessage } from '@/lib/documentSubmission';
import type { CaseDocumentStatus, CaseWorkspace } from '@/lib/api';
import { DialogPanel } from '../../DialogPanel';

import { AddDocumentDialog } from '../dialogs/AddDocumentDialog';
import { CaseConfigDialog } from '../dialogs/CaseConfigDialog';
import { CreateSuiteDialog } from '../dialogs/CreateSuiteDialog';
import { DeleteDocumentDialog } from '../dialogs/DeleteDocumentDialog';
import { RenameDocumentDialog } from '../dialogs/RenameDocumentDialog';
import type { DocumentStats, NewDocumentInput, NewDocumentSuiteInput } from '../types';
import { formatDate, statusColor, titleize } from '../utils';
import { buttonClasses } from '../../ui';

type DocumentsSectionProps = {
  workspace: CaseWorkspace;
  documentStats: DocumentStats;
  expandedSuites: string[];
  onToggleSuite: (suiteId: string) => void;
  onAddCustomDocument: (input: NewDocumentInput) => Promise<boolean>;
  addingDocument: boolean;
  onCreateSuite: (input: NewDocumentSuiteInput) => Promise<boolean>;
  creatingSuite: boolean;
  onApplySuite: () => void;
  onSendReminders: () => Promise<void>;
  sendingBulkReminders: boolean;
  /** Emails the client one message listing every outstanding document request. */
  onEmailDocumentRequests: () => Promise<void>;
  emailingDocumentRequests: boolean;
  onDownloadAll: () => void;
  onRenameDocument: (documentId: string, name: string) => Promise<boolean>;
  renamingDocumentId: string | null;
  onViewDocument: (documentId: string) => Promise<void>;
  viewingDocumentId: string | null;
  onDownloadDocument: (documentId: string) => Promise<void>;
  downloadingDocumentId: string | null;
  onUploadDocument: (documentId: string, file: File) => Promise<void>;
  onAddRetainer: (file: File) => Promise<void>;
  uploadingDocumentId: string | null;
  onUpdateDocumentStatus: (
    documentId: string,
    status: CaseDocumentStatus,
    rejectionNote?: string | null
  ) => Promise<void>;
  updatingDocumentId: string | null;
  onDeleteDocument: (documentId: string) => Promise<boolean>;
  deletingDocumentId: string | null;
};

export function DocumentsSection({
  workspace,
  documentStats,
  expandedSuites,
  onToggleSuite,
  onAddCustomDocument,
  addingDocument,
  onCreateSuite,
  creatingSuite,
  onApplySuite,
  onSendReminders,
  sendingBulkReminders,
  onEmailDocumentRequests,
  emailingDocumentRequests,
  onDownloadAll,
  onRenameDocument,
  renamingDocumentId,
  onViewDocument,
  viewingDocumentId,
  onDownloadDocument,
  downloadingDocumentId,
  onUploadDocument,
  onAddRetainer,
  uploadingDocumentId,
  onUpdateDocumentStatus,
  updatingDocumentId,
  onDeleteDocument,
  deletingDocumentId,
}: DocumentsSectionProps) {
  const [isAddDocumentDialogOpen, setIsAddDocumentDialogOpen] = useState(false);
  const [isCreateSuiteDialogOpen, setIsCreateSuiteDialogOpen] = useState(false);
  const [isCreatingSuite, setIsCreatingSuite] = useState(false);
  const [renameTarget, setRenameTarget] = useState<{ id: string; name: string } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null);
  const [noteTarget, setNoteTarget] = useState<{ name: string; note: string } | null>(null);
  const [rejectionTarget, setRejectionTarget] = useState<{
    id: string;
    name: string;
    note: string;
  } | null>(null);
  const [rejectionError, setRejectionError] = useState<string | null>(null);
  // Same rule as the server: requested, or rejected and needing a new file.
  const outstandingCount = workspace.documents.filter(
    (document) => document.status === 'requested' || document.status === 'rejected'
  ).length;

  const handleCreateSuite = async (input: NewDocumentSuiteInput): Promise<boolean> => {
    setIsCreatingSuite(true);
    try {
      return await onCreateSuite(input);
    } finally {
      setIsCreatingSuite(false);
    }
  };

  const handleRenameDocument = async (nextName: string): Promise<boolean> => {
    if (!renameTarget) {
      return false;
    }
    const success = await onRenameDocument(renameTarget.id, nextName);
    if (success) {
      setRenameTarget(null);
    }
    return success;
  };

  const handleDeleteDocument = async (): Promise<void> => {
    if (!deleteTarget) {
      return;
    }
    const success = await onDeleteDocument(deleteTarget.id);
    if (success) {
      setDeleteTarget(null);
    }
  };

  const handleStatusChange = (
    documentId: string,
    documentName: string,
    currentRejectionNote: string | null | undefined,
    nextStatus: CaseDocumentStatus
  ) => {
    if (nextStatus === 'rejected') {
      setRejectionError(null);
      setRejectionTarget({
        id: documentId,
        name: documentName,
        note: currentRejectionNote ?? '',
      });
      return;
    }

    void onUpdateDocumentStatus(documentId, nextStatus, null);
  };

  const handleRejectDocument = async (): Promise<void> => {
    if (!rejectionTarget) {
      return;
    }

    const normalizedNote = rejectionTarget.note.trim();
    if (!normalizedNote) {
      setRejectionError('Add a short note explaining why the document was rejected.');
      return;
    }

    setRejectionError(null);
    await onUpdateDocumentStatus(rejectionTarget.id, 'rejected', normalizedNote);
    setRejectionTarget(null);
  };

  const documentStatusOptions: Array<{ value: CaseDocumentStatus; label: string }> = [
    { value: 'requested', label: 'Requested' },
    { value: 'received', label: 'Received' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'not_requested', label: 'Not Requested' },
  ];

  return (
    <>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Document Requests</h2>
          <p className="text-gray-600">
            Configure requests and securely add retainers or other firm-provided documents.
          </p>
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-5 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <div className="text-2xl font-bold text-green-700">{documentStats.accepted}</div>
            <div className="text-sm text-green-600">Accepted</div>
          </div>
          <div className="bg-primary-50 border border-primary-200 rounded-md p-4">
            <div className="text-2xl font-bold text-primary-700">{documentStats.received}</div>
            <div className="text-sm text-primary-600">Received</div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-md p-4">
            <div className="text-2xl font-bold text-amber-700">{documentStats.requested}</div>
            <div className="text-sm text-amber-600">Requested</div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <div className="text-2xl font-bold text-red-700">{documentStats.rejected}</div>
            <div className="text-sm text-red-600">Rejected</div>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
            <div className="text-2xl font-bold text-gray-700">{documentStats.notRequested}</div>
            <div className="text-sm text-gray-600">Not Requested</div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-md shadow-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                className={buttonClasses('primary')}
                onClick={() => setIsAddDocumentDialogOpen(true)}
              >
                <Plus className="w-4 h-4" />
                Add Custom Document
              </button>
              <label
                className={`${buttonClasses('secondary')} ${
                  addingDocument || uploadingDocumentId !== null ? 'cursor-wait opacity-60' : 'cursor-pointer'
                }`}
              >
                <Upload className="w-4 h-4" />
                Add Retainer
                <input
                  className="sr-only"
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  disabled={addingDocument || uploadingDocumentId !== null}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    event.target.value = '';
                    if (file) {
                      void onAddRetainer(file);
                    }
                  }}
                />
              </label>
              <button
                className={buttonClasses('secondary')}
                onClick={() => setIsCreateSuiteDialogOpen(true)}
              >
                <FolderPlus className="w-4 h-4" />
                Create Suite
              </button>
              <button className={buttonClasses('secondary')} onClick={onApplySuite}>
                Expand Suites
              </button>
              <button
                className={buttonClasses('secondary')}
                onClick={() => {
                  void onSendReminders();
                }}
                disabled={sendingBulkReminders}
              >
                <Send className="w-4 h-4" />
                {sendingBulkReminders ? 'Sending...' : 'Send Reminders'}
              </button>
            </div>
            <button
              className={buttonClasses('secondary')}
              onClick={onDownloadAll}
            >
              <Download className="w-4 h-4" />
              Download All
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {workspace.document_suites.map((suite) => (
            <div key={suite.id} className="bg-white border border-gray-200 rounded-md shadow-card overflow-hidden">
              <div
                onClick={() => onToggleSuite(suite.id)}
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {expandedSuites.includes(suite.id) ? (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-900">{suite.name}</h3>
                      {suite.recommended ? (
                        <span className="px-2 py-0.5 bg-primary-50 text-primary-700 ring-1 ring-inset ring-primary-200 text-xs font-medium rounded">Recommended</span>
                      ) : null}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{suite.reason}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-gray-600">
                    {suite.documents.filter((document) => document.status === 'accepted').length} /{' '}
                    {suite.documents.length} complete
                  </div>
                </div>
              </div>

              {expandedSuites.includes(suite.id) ? (
                <div className="border-t border-gray-200">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Document</th>
                        <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Status</th>
                        <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Due Date</th>
                        <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Required</th>
                        <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {suite.documents.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-4 py-6 text-sm text-gray-500">
                            No documents in this suite yet.
                          </td>
                        </tr>
                      ) : null}
                      {suite.documents.map((document) => (
                        <tr key={document.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div>
                              <div className="font-medium text-gray-900 text-sm">{document.name}</div>
                              <div className="text-xs text-gray-500 mt-0.5">{document.instructions ?? ''}</div>
                              {document.file_name && (
                                <p className="text-xs text-gray-600 mt-1">Submitted file: {document.file_name}</p>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="space-y-2">
                              <span
                                className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${statusColor(document.status)}`}
                              >
                                {securityScanLabel(document.status) ?? titleize(document.status)}
                              </span>
                              <select
                                value={document.status}
                                onClick={(event) => event.stopPropagation()}
                                onChange={(event) =>
                                  handleStatusChange(
                                    document.id,
                                    document.name,
                                    document.rejection_note,
                                    event.target.value as CaseDocumentStatus
                                  )
                                }
                                disabled={updatingDocumentId === document.id || Boolean(securityScanLabel(document.status))}
                                className="w-40 px-2 py-1 text-xs border border-gray-300 rounded bg-white text-gray-800 disabled:opacity-60"
                              >
                                {securityScanLabel(document.status) && (
                                  <option value={document.status} disabled>{securityScanLabel(document.status)}</option>
                                )}
                                {documentStatusOptions.map((statusOption) => (
                                  <option key={statusOption.value} value={statusOption.value}>
                                    {statusOption.label}
                                  </option>
                                ))}
                              </select>
                              {document.rejection_note?.trim() ? (
                                <p className="max-w-xs text-xs text-red-600">
                                  Rejection note: {document.rejection_note}
                                </p>
                              ) : null}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600">{formatDate(document.due_date)}</td>
                          <td className="px-4 py-3">
                            {document.required ? (
                              <span className="text-red-600 text-xs font-medium">Required</span>
                            ) : (
                              <span className="text-gray-500 text-xs">Optional</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <label
                                className={`p-1 rounded ${
                                  uploadingDocumentId === document.id
                                    ? 'cursor-wait opacity-50'
                                    : 'cursor-pointer hover:bg-gray-100'
                                }`}
                                title={document.latest_case_document_id ? 'Replace file' : 'Upload retainer or firm document'}
                              >
                                <Upload className="w-4 h-4 text-gray-600" />
                                <span className="sr-only">
                                  {document.latest_case_document_id ? `Replace ${document.name}` : `Upload ${document.name}`}
                                </span>
                                <input
                                  className="sr-only"
                                  type="file"
                                  accept=".pdf,.jpg,.jpeg,.png,.docx,application/pdf,image/jpeg,image/png,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                  disabled={uploadingDocumentId !== null}
                                  onChange={(event) => {
                                    const file = event.target.files?.[0];
                                    event.target.value = '';
                                    if (file) {
                                      void onUploadDocument(document.id, file);
                                    }
                                  }}
                                />
                              </label>
                              <button
                                className="p-1 hover:bg-gray-100 rounded disabled:opacity-50"
                                disabled={!document.can_download || viewingDocumentId === document.id}
                                onClick={(event) => {
                                  event.stopPropagation();
                                  void onViewDocument(document.id);
                                }}
                                title={document.can_download ? 'View submitted file in browser' : unavailableFileMessage(document)}
                              >
                                <Eye className="w-4 h-4 text-gray-600" />
                              </button>
                              <button
                                className="p-1 hover:bg-gray-100 rounded disabled:opacity-50"
                                disabled={!document.can_download || downloadingDocumentId === document.id}
                                onClick={(event) => {
                                  event.stopPropagation();
                                  void onDownloadDocument(document.id);
                                }}
                                title={document.can_download ? 'Download submitted file' : unavailableFileMessage(document)}
                              >
                                <Download className="w-4 h-4 text-gray-600" />
                              </button>
                              <button
                                className="p-1 hover:bg-gray-100 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  if (!document.client_note?.trim()) {
                                    return;
                                  }
                                  setNoteTarget({
                                    name: document.name,
                                    note: document.client_note ?? '',
                                  });
                                }}
                                title={document.client_note?.trim() ? 'View client note' : 'No client note'}
                                disabled={!document.client_note?.trim()}
                              >
                                <StickyNote className="w-4 h-4 text-gray-600" />
                              </button>
                              <button
                                className="p-1 hover:bg-gray-100 rounded"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setRenameTarget({ id: document.id, name: document.name });
                                }}
                                title="Rename Document"
                              >
                                <Edit2 className="w-4 h-4 text-gray-600" />
                              </button>
                              <button
                                className="p-1 hover:bg-gray-100 rounded"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setDeleteTarget({ id: document.id, name: document.name });
                                }}
                                title="Delete Document"
                              >
                                <Trash2 className="w-4 h-4 text-gray-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>
          ))}
        </div>

        {/* One email to the client listing everything still outstanding (requested or rejected). */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-gray-200 rounded-md shadow-card p-4">
          <p className="text-sm text-gray-600">
            {outstandingCount === 0
              ? 'No outstanding document requests.'
              : `${outstandingCount} document${outstandingCount === 1 ? ' is' : 's are'} still outstanding.`}
          </p>
          <button
            type="button"
            className={buttonClasses('primary')}
            onClick={() => {
              void onEmailDocumentRequests();
            }}
            disabled={emailingDocumentRequests || outstandingCount === 0}
          >
            <Mail className="w-4 h-4" />
            {emailingDocumentRequests ? 'Sending...' : 'Email All Requests to Client'}
          </button>
        </div>
      </div>

      {isAddDocumentDialogOpen ? (
        <AddDocumentDialog
          workspace={workspace}
          submitting={addingDocument}
          onClose={() => setIsAddDocumentDialogOpen(false)}
          onSubmit={onAddCustomDocument}
        />
      ) : null}
      {isCreateSuiteDialogOpen ? (
        <CreateSuiteDialog
          submitting={creatingSuite || isCreatingSuite}
          onClose={() => setIsCreateSuiteDialogOpen(false)}
          onSubmit={handleCreateSuite}
        />
      ) : null}
      {renameTarget ? (
        <RenameDocumentDialog
          initialName={renameTarget.name}
          submitting={renamingDocumentId === renameTarget.id}
          onClose={() => setRenameTarget(null)}
          onSubmit={handleRenameDocument}
        />
      ) : null}
      {deleteTarget ? (
        <DeleteDocumentDialog
          documentName={deleteTarget.name}
          submitting={deletingDocumentId === deleteTarget.id}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDeleteDocument}
        />
      ) : null}
      {noteTarget ? (
        <div className="fixed inset-0 z-[85] bg-navy-900/50 flex items-center justify-center p-4">
          <DialogPanel labelledBy="client-note-title" onClose={() => setNoteTarget(null)} className="w-full max-w-lg bg-white rounded-md border border-gray-200 shadow-popover overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 id="client-note-title" className="text-base font-semibold text-gray-900">Client Note</h3>
                <p className="text-xs text-gray-500 mt-1">{noteTarget.name}</p>
              </div>
              <button
                type="button"
                className="p-1 rounded hover:bg-gray-100"
                onClick={() => setNoteTarget(null)}
                aria-label="Close note dialog"
              >
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="px-5 py-4">
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{noteTarget.note}</p>
            </div>
            <div className="px-5 py-3 border-t border-gray-200 flex justify-end">
              <button
                type="button"
                onClick={() => setNoteTarget(null)}
                className={buttonClasses('secondary')}
              >
                Close
              </button>
            </div>
          </DialogPanel>
        </div>
      ) : null}
      {rejectionTarget ? (
        <CaseConfigDialog
          title="Reject Document"
          description="Explain why this document was rejected so the client knows what to replace."
          onClose={() => {
            setRejectionTarget(null);
            setRejectionError(null);
          }}
        >
          <div className="px-6 py-5 space-y-4">
            <p className="text-sm text-gray-700">
              Reject <span className="font-semibold text-gray-900">{rejectionTarget.name}</span>?
            </p>
            <div>
              <label htmlFor="rejection-note" className="block text-sm font-medium text-gray-700 mb-2">
                Rejection note
              </label>
              <textarea
                id="rejection-note"
                value={rejectionTarget.note}
                onChange={(event) => {
                  setRejectionError(null);
                  setRejectionTarget((current) =>
                    current
                      ? {
                          ...current,
                          note: event.target.value,
                        }
                      : current
                  );
                }}
                rows={4}
                maxLength={2000}
                placeholder="Tell the client what is wrong with this file and what they should upload instead."
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
              />
              {rejectionError ? <p className="mt-2 text-xs text-red-600">{rejectionError}</p> : null}
            </div>
          </div>
          <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setRejectionTarget(null);
                setRejectionError(null);
              }}
              disabled={updatingDocumentId === rejectionTarget.id}
              className={buttonClasses('secondary')}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                void handleRejectDocument();
              }}
              disabled={updatingDocumentId === rejectionTarget.id}
              className={buttonClasses('danger')}
            >
              {updatingDocumentId === rejectionTarget.id ? 'Saving...' : 'Reject Document'}
            </button>
          </div>
        </CaseConfigDialog>
      ) : null}
    </>
  );
}
