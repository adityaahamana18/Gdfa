import React, { useState, useEffect } from 'react';
import { enquiryService } from '../api/client';
import { MessageSquareText, Filter, CheckCircle2, Clock, Eye, Save } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const EnquiriesManager = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [saving, setSaving] = useState(false);

  const [editStatus, setEditStatus] = useState('PENDING');
  const [adminNotes, setAdminNotes] = useState('');

  const loadData = async () => {
    try {
      const data = await enquiryService.getEnquiries();
      setEnquiries(data?.results || data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenDetail = (enq) => {
    setSelectedEnquiry(enq);
    setEditStatus(enq.status);
    setAdminNotes(enq.admin_notes || '');
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await enquiryService.updateEnquiry(selectedEnquiry.id, {
        status: editStatus,
        admin_notes: adminNotes,
      });
      setSelectedEnquiry(null);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to update enquiry.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Applications & Enquiries..." />;

  const filtered = statusFilter === 'ALL'
    ? enquiries
    : enquiries.filter((e) => e.status === statusFilter);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl text-gdfa-navy uppercase tracking-wide">
            Public Applications & Enquiries
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Review club affiliations, youth trial requests, coaching applications, and general correspondence
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 text-xs">
          <button
            onClick={() => setStatusFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg font-bold transition ${
              statusFilter === 'ALL' ? 'bg-gdfa-navy text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            All ({enquiries.length})
          </button>
          <button
            onClick={() => setStatusFilter('PENDING')}
            className={`px-3 py-1.5 rounded-lg font-bold transition ${
              statusFilter === 'PENDING' ? 'bg-rose-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setStatusFilter('REVIEWED')}
            className={`px-3 py-1.5 rounded-lg font-bold transition ${
              statusFilter === 'REVIEWED' ? 'bg-amber-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            In Review
          </button>
          <button
            onClick={() => setStatusFilter('RESOLVED')}
            className={`px-3 py-1.5 rounded-lg font-bold transition ${
              statusFilter === 'RESOLVED' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Resolved
          </button>
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Applicant</th>
                <th className="py-3 px-3">Enquiry Type</th>
                <th className="py-3 px-4">Subject & Excerpt</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-3">Submitted At</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((enq) => (
                <tr key={enq.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-bold text-slate-900">
                    <span>{enq.full_name}</span>
                    <span className="text-[11px] text-slate-400 font-normal block">{enq.email} • {enq.phone}</span>
                  </td>
                  <td className="py-3 px-3">
                    <Badge variant="primary" size="sm">
                      {enq.enquiry_type_display}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-semibold text-slate-800 block text-xs">{enq.subject}</span>
                    <span className="text-[11px] text-slate-400 line-clamp-1">{enq.message}</span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <Badge
                      variant={
                        enq.status === 'PENDING'
                          ? 'danger'
                          : enq.status === 'REVIEWED'
                          ? 'warning'
                          : 'success'
                      }
                      size="sm"
                    >
                      {enq.status_display}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 text-slate-400 font-mono text-[11px]">
                    {new Date(enq.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => handleOpenDetail(enq)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-gdfa-navy hover:text-white text-slate-700 font-bold rounded-lg transition"
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Modal */}
      {selectedEnquiry && (
        <Modal
          isOpen={!!selectedEnquiry}
          onClose={() => setSelectedEnquiry(null)}
          title={`Enquiry Review: ${selectedEnquiry.subject || 'Application'}`}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleUpdateStatus} className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="font-bold text-slate-400 uppercase text-[10px]">Applicant:</span>
                <span className="font-bold text-slate-900">{selectedEnquiry.full_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-slate-400 uppercase text-[10px]">Email / Phone:</span>
                <span className="text-slate-700">{selectedEnquiry.email} • {selectedEnquiry.phone}</span>
              </div>
              {selectedEnquiry.club_or_organization && (
                <div className="flex justify-between">
                  <span className="font-bold text-slate-400 uppercase text-[10px]">Organization:</span>
                  <span className="text-slate-700">{selectedEnquiry.club_or_organization}</span>
                </div>
              )}
            </div>

            <div>
              <span className="block text-xs font-bold uppercase text-slate-700 mb-1">Applicant Message:</span>
              <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed max-h-40 overflow-y-auto">
                {selectedEnquiry.message}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Status Workflow</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                >
                  <option value="PENDING">Pending Review</option>
                  <option value="REVIEWED">Under Review / In Progress</option>
                  <option value="RESOLVED">Resolved / Processed</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Source IP Address</label>
                <input
                  type="text"
                  disabled
                  value={selectedEnquiry.ip_address || '127.0.0.1'}
                  className="w-full bg-slate-100 border border-slate-200 text-xs font-mono rounded-xl p-2.5 text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                Internal Administrative Action Notes
              </label>
              <textarea
                rows={3}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Internal memo regarding verification status or committee decision..."
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs"
              >
                {saving ? 'Updating...' : 'Update Status'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

