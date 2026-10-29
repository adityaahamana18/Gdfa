import React, { useState, useEffect } from 'react';
import { enquiryService } from '../api/client';
import { 
  MessageSquareText, Filter, CheckCircle2, Clock, Eye, Save, 
  Trash2, Search, Mail, Phone, Building2, User, HelpCircle, ShieldCheck, ExternalLink
} from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const EnquiriesManager = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [sourceFilter, setSourceFilter] = useState('ALL'); // 'ALL' | 'CONTACT' | 'GET_INVOLVED'
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [editStatus, setEditStatus] = useState('PENDING');
  const [adminNotes, setAdminNotes] = useState('');

  const loadData = async () => {
    try {
      const data = await enquiryService.getEnquiries();
      setEnquiries(data?.results || data || []);
    } catch (err) {
      console.error('Failed to load enquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenDetail = (enq) => {
    setSelectedEnquiry(enq);
    setEditStatus(enq.status || 'PENDING');
    setAdminNotes(enq.admin_notes || '');
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    if (!selectedEnquiry) return;
    setSaving(true);
    try {
      await enquiryService.updateEnquiry(selectedEnquiry.id, {
        status: editStatus,
        admin_notes: adminNotes,
      });
      setSelectedEnquiry(null);
      await loadData();
    } catch (err) {
      alert(err.message || 'Failed to update enquiry status.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to permanently delete submission from "${name}"?`)) {
      return;
    }
    setDeletingId(id);
    try {
      await enquiryService.deleteEnquiry(id);
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry(null);
      }
      await loadData();
    } catch (err) {
      alert(err.message || 'Failed to delete submission.');
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Applications & Enquiries..." />;

  // Counts
  const totalCount = enquiries.length;
  const contactCount = enquiries.filter((e) => e.enquiry_type === 'GENERAL_CONTACT').length;
  const getInvolvedCount = enquiries.filter((e) => e.enquiry_type !== 'GENERAL_CONTACT').length;

  // Filter pipeline
  const filtered = enquiries.filter((enq) => {
    // 1. Source Filter (Contact vs Get Involved)
    if (sourceFilter === 'CONTACT' && enq.enquiry_type !== 'GENERAL_CONTACT') return false;
    if (sourceFilter === 'GET_INVOLVED' && enq.enquiry_type === 'GENERAL_CONTACT') return false;

    // 2. Status Filter
    if (statusFilter !== 'ALL' && enq.status !== statusFilter) return false;

    // 3. Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = enq.full_name?.toLowerCase().includes(q);
      const matchEmail = enq.email?.toLowerCase().includes(q);
      const matchPhone = enq.phone?.toLowerCase().includes(q);
      const matchSubject = enq.subject?.toLowerCase().includes(q);
      const matchOrg = enq.club_or_organization?.toLowerCase().includes(q);
      const matchMsg = enq.message?.toLowerCase().includes(q);
      if (!matchName && !matchEmail && !matchPhone && !matchSubject && !matchOrg && !matchMsg) {
        return false;
      }
    }

    return true;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header & Source Badges */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-gdfa-red animate-pulse" />
            <span className="text-[11px] font-black uppercase tracking-widest text-gdfa-red">
              Official Enquiry Registry
            </span>
          </div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-gdfa-navy uppercase tracking-wide mt-0.5">
            Public Submissions & Applications
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time submissions from both the <strong>Contact Page</strong> and the <strong>Get Involved Application Portal</strong>.
          </p>
        </div>

        {/* Source Segmented Toggle: All vs Contact Form vs Get Involved */}
        <div className="inline-flex bg-slate-200/80 p-1.5 rounded-2xl border border-slate-300 text-xs shadow-xs">
          <button
            onClick={() => setSourceFilter('ALL')}
            className={`px-3.5 py-2 rounded-xl font-extrabold uppercase tracking-wider transition ${
              sourceFilter === 'ALL'
                ? 'bg-gdfa-navy text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            All Submissions ({totalCount})
          </button>
          <button
            onClick={() => setSourceFilter('CONTACT')}
            className={`px-3.5 py-2 rounded-xl font-extrabold uppercase tracking-wider transition flex items-center gap-1.5 ${
              sourceFilter === 'CONTACT'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-blue-700'
            }`}
          >
            <Mail size={13} />
            <span>Contact Form ({contactCount})</span>
          </button>
          <button
            onClick={() => setSourceFilter('GET_INVOLVED')}
            className={`px-3.5 py-2 rounded-xl font-extrabold uppercase tracking-wider transition flex items-center gap-1.5 ${
              sourceFilter === 'GET_INVOLVED'
                ? 'bg-gdfa-red text-white shadow-sm'
                : 'text-slate-700 hover:text-gdfa-red'
            }`}
          >
            <ShieldCheck size={13} />
            <span>Get Involved ({getInvolvedCount})</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by applicant name, phone, email, club, or keyword..."
            className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-10 pr-4 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-navy focus:bg-white transition"
          />
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none text-xs">
          <button
            onClick={() => setStatusFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg font-bold transition shrink-0 ${
              statusFilter === 'ALL' ? 'bg-gdfa-navy text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Status
          </button>
          <button
            onClick={() => setStatusFilter('PENDING')}
            className={`px-3 py-1.5 rounded-lg font-bold transition shrink-0 ${
              statusFilter === 'PENDING' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setStatusFilter('REVIEWED')}
            className={`px-3 py-1.5 rounded-lg font-bold transition shrink-0 ${
              statusFilter === 'REVIEWED' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            In Review
          </button>
          <button
            onClick={() => setStatusFilter('RESOLVED')}
            className={`px-3 py-1.5 rounded-lg font-bold transition shrink-0 ${
              statusFilter === 'RESOLVED' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Resolved
          </button>
          <button
            onClick={() => setStatusFilter('ARCHIVED')}
            className={`px-3 py-1.5 rounded-lg font-bold transition shrink-0 ${
              statusFilter === 'ARCHIVED' ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Archived
          </button>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16 px-4 space-y-2">
            <MessageSquareText size={36} className="mx-auto text-slate-300" />
            <h3 className="font-heading font-black text-slate-700 text-base">
              No Submissions Found
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No applications or contact queries matched your selected filter criteria.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-white font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Origin / Form</th>
                  <th className="py-3.5 px-4">Applicant & Contact</th>
                  <th className="py-3.5 px-4">Subject & Message</th>
                  <th className="py-3.5 px-3 text-center">Status</th>
                  <th className="py-3.5 px-3">Received At</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((enq) => {
                  const isContact = enq.enquiry_type === 'GENERAL_CONTACT';
                  return (
                    <tr key={enq.id} className="hover:bg-slate-50/80 transition">
                      {/* Origin / Program Badge */}
                      <td className="py-3.5 px-4">
                        {isContact ? (
                          <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md">
                            <Mail size={11} />
                            <span>Contact Form</span>
                          </span>
                        ) : (
                          <div className="space-y-1">
                            <span className="inline-flex items-center gap-1.5 bg-red-50 text-gdfa-red border border-red-200 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md">
                              <ShieldCheck size={11} />
                              <span>Get Involved</span>
                            </span>
                            <span className="block text-[11px] font-bold text-slate-700">
                              {enq.enquiry_type_display}
                            </span>
                          </div>
                        )}
                      </td>

                      {/* Applicant Info */}
                      <td className="py-3.5 px-4">
                        <div className="font-heading font-black text-slate-900 text-xs">
                          {enq.full_name}
                        </div>
                        {enq.club_or_organization && (
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-600 font-semibold mt-0.5">
                            <Building2 size={11} className="text-slate-400" />
                            <span>{enq.club_or_organization}</span>
                          </span>
                        )}
                        <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1">
                          <a
                            href={`mailto:${enq.email}`}
                            className="hover:text-gdfa-navy hover:underline flex items-center gap-1 truncate max-w-[150px]"
                            title={enq.email}
                          >
                            <Mail size={11} />
                            <span className="truncate">{enq.email}</span>
                          </a>
                          <span>•</span>
                          <a
                            href={`tel:${enq.phone}`}
                            className="hover:text-gdfa-navy hover:underline flex items-center gap-1 shrink-0 font-mono"
                          >
                            <Phone size={11} />
                            <span>{enq.phone}</span>
                          </a>
                        </div>
                      </td>

                      {/* Subject & Message snippet */}
                      <td className="py-3.5 px-4 max-w-xs">
                        <span className="font-bold text-slate-900 block truncate text-xs">
                          {enq.subject || (isContact ? 'General Secretariat Query' : 'Application Submission')}
                        </span>
                        <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 leading-relaxed">
                          {enq.message}
                        </p>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-3 text-center">
                        <Badge
                          variant={
                            enq.status === 'PENDING'
                              ? 'danger'
                              : enq.status === 'REVIEWED'
                              ? 'warning'
                              : enq.status === 'RESOLVED'
                              ? 'success'
                              : 'default'
                          }
                          size="sm"
                        >
                          {enq.status_display || enq.status}
                        </Badge>
                      </td>

                      {/* Timestamp */}
                      <td className="py-3.5 px-3 text-slate-500 font-mono text-[11px] whitespace-nowrap">
                        {new Date(enq.created_at).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenDetail(enq)}
                            className="px-3 py-1.5 bg-slate-100 hover:bg-gdfa-navy hover:text-white text-slate-800 text-xs font-extrabold uppercase tracking-wider rounded-lg transition"
                          >
                            Review
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(enq.id, enq.full_name)}
                            disabled={deletingId === enq.id}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                            title="Delete submission"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Review & Details Modal */}
      {selectedEnquiry && (
        <Modal
          isOpen={!!selectedEnquiry}
          onClose={() => setSelectedEnquiry(null)}
          title={`Submission Details — Ref #${selectedEnquiry.id}`}
          maxWidth="max-w-2xl"
        >
          <form onSubmit={handleUpdateStatus} className="space-y-5">
            {/* Source Banner */}
            <div className={`p-3.5 rounded-xl border flex items-center justify-between text-xs ${
              selectedEnquiry.enquiry_type === 'GENERAL_CONTACT'
                ? 'bg-blue-50 border-blue-200 text-blue-900'
                : 'bg-red-50 border-red-200 text-gdfa-red'
            }`}>
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} />
                <span className="font-extrabold uppercase tracking-wider">
                  {selectedEnquiry.enquiry_type === 'GENERAL_CONTACT'
                    ? 'Origin: Contact Secretariat Desk'
                    : `Origin: Get Involved Portal (${selectedEnquiry.enquiry_type_display})`}
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-600">
                {new Date(selectedEnquiry.created_at).toLocaleString('en-IN')}
              </span>
            </div>

            {/* Applicant Profile Grid */}
            <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-slate-200/80">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Applicant Full Name
                  </span>
                  <span className="text-sm font-black text-slate-900 block">
                    {selectedEnquiry.full_name}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Affiliated Organization / School / Club
                  </span>
                  <span className="text-sm font-bold text-slate-800 block">
                    {selectedEnquiry.club_or_organization || '— (Direct Citizen / Individual)'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red flex items-center gap-1.5"
                  >
                    <Mail size={13} />
                    <span>{selectedEnquiry.email}</span>
                  </a>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Contact Phone Number
                  </span>
                  <a
                    href={`tel:${selectedEnquiry.phone}`}
                    className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red flex items-center gap-1.5 font-mono"
                  >
                    <Phone size={13} />
                    <span>{selectedEnquiry.phone}</span>
                  </a>
                </div>
              </div>

              {selectedEnquiry.subject && (
                <div className="pt-2 border-t border-slate-200/80">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Subject Line
                  </span>
                  <span className="font-bold text-slate-900 text-xs">
                    {selectedEnquiry.subject}
                  </span>
                </div>
              )}
            </div>

            {/* Applicant Detailed Message */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Full Inquiry / Application Message
              </label>
              <div className="bg-white p-4 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap select-text">
                {selectedEnquiry.message}
              </div>
            </div>

            {/* Workflow Status & IP Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Workflow Action Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 text-xs font-bold text-slate-900 rounded-xl p-3 outline-hidden focus:bg-white focus:border-gdfa-navy"
                >
                  <option value="PENDING">Pending Review</option>
                  <option value="REVIEWED">Under Review / In Progress</option>
                  <option value="RESOLVED">Resolved / Processed</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Client Source IP Address
                </label>
                <input
                  type="text"
                  disabled
                  value={selectedEnquiry.ip_address || '127.0.0.1 (Local)'}
                  className="w-full bg-slate-100 border border-slate-200 text-xs font-mono rounded-xl p-3 text-slate-500"
                />
              </div>
            </div>

            {/* Internal Secretariat Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Internal Administrative Memo / Verification Notes
              </label>
              <textarea
                rows={3}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Add internal notes regarding phone verification, trial slot assignment, or committee approval..."
                className="w-full bg-slate-50 border border-slate-300 text-xs text-slate-900 rounded-xl p-3 outline-hidden focus:bg-white focus:border-gdfa-navy"
              />
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3">
              <button
                type="button"
                onClick={() => handleDelete(selectedEnquiry.id, selectedEnquiry.full_name)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-800 hover:bg-rose-50 px-4 py-2.5 rounded-xl transition"
              >
                <Trash2 size={14} />
                <span>Delete Submission</span>
              </button>

              <div className="w-full sm:w-auto flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setSelectedEnquiry(null)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-gdfa-navy hover:bg-gdfa-red text-white text-xs font-extrabold uppercase tracking-wider rounded-xl shadow-md transition disabled:opacity-50"
                >
                  {saving ? 'Updating...' : 'Save & Update Status'}
                </button>
              </div>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
