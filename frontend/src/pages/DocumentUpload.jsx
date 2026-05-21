import { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import DocumentUploadModal from '../components/modals/DocumentUploadModal';
import DocumentVersionTable from '../components/tables/DocumentVersionTable';
import ApprovalTimeline from '../components/timeline/ApprovalTimeline';
import { Upload } from 'lucide-react';

export default function DocumentUpload() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [documents, setDocuments] = useState([
    {
      name: 'Q1_Budget_2024.xlsx',
      size: 2048576,
      uploadedBy: 'John Smith',
      uploadedAt: '2024-01-15T10:30:00Z',
      status: 'active',
    },
    {
      name: 'Vendor_Agreement.pdf',
      size: 1524288,
      uploadedBy: 'Jane Doe',
      uploadedAt: '2024-01-14T14:22:00Z',
      status: 'active',
    },
    {
      name: 'Compliance_Report.docx',
      size: 856000,
      uploadedBy: 'Mike Johnson',
      uploadedAt: '2024-01-13T09:15:00Z',
      status: 'archived',
    },
  ]);

  const [approvalSteps] = useState([
    {
      title: 'Document Submitted',
      status: 'completed',
      approver: 'System',
      timestamp: '2024-01-15T10:30:00Z',
      comment: 'Document uploaded to system',
    },
    {
      title: 'Initial Review',
      status: 'completed',
      approver: 'Sarah Williams',
      timestamp: '2024-01-15T11:45:00Z',
      comment: 'Compliance check passed',
    },
    {
      title: 'Finance Approval',
      status: 'completed',
      approver: 'Robert Chen',
      timestamp: '2024-01-15T13:20:00Z',
      comment: 'Budget allocation verified',
    },
    {
      title: 'Executive Sign-off',
      status: 'pending',
      approver: 'David Martinez',
      timestamp: null,
      comment: 'Awaiting review',
    },
  ]);

  const handleUpload = (newFiles) => {
    const uploadedDocs = newFiles.map((file) => ({
      ...file,
      status: 'active',
    }));
    setDocuments((prev) => [...uploadedDocs, ...prev]);
  };

  const handleDelete = (doc) => {
    if (window.confirm(`Delete "${doc.name}"?`)) {
      setDocuments((prev) => prev.filter((d) => d.name !== doc.name));
    }
  };

  const handleDownload = (doc) => {
    console.log('Download:', doc.name);
    // In a real app, this would trigger a download
  };

  const handleView = (doc) => {
    console.log('View:', doc.name);
    // In a real app, this would open a viewer modal
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Documents</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Manage and track document uploads and approvals</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            <Upload size={20} />
            Upload Document
          </button>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Document Version Table */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Version History</h2>
              <DocumentVersionTable
                documents={documents}
                onDelete={handleDelete}
                onDownload={handleDownload}
                onView={handleView}
              />
            </div>
          </div>

          {/* Sidebar - 1 column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Stats */}
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Document Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Total Documents</span>
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{documents.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Active</span>
                  <span className="text-lg font-semibold text-green-600 dark:text-green-400">
                    {documents.filter((d) => d.status === 'active').length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Archived</span>
                  <span className="text-lg font-semibold text-gray-600 dark:text-gray-400">
                    {documents.filter((d) => d.status === 'archived').length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Approval Timeline */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Approval Flow</h2>
          <ApprovalTimeline steps={approvalSteps} />
        </div>
      </div>

      {/* Upload Modal */}
      <DocumentUploadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onUpload={handleUpload}
      />
    </DashboardLayout>
  );
}
