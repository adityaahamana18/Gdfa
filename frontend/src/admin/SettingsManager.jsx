import React, { useState, useEffect } from 'react';
import { siteService } from '../api/client';
import { Settings, Save, CheckCircle2, Shield, Phone, Mail, MapPin } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export const SettingsManager = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    siteService.getSettings()
      .then((data) => setSettings(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      const updated = await siteService.updateSettings(settings);
      setSettings(updated);
      try {
        localStorage.setItem('gdfa_settings_cache', JSON.stringify(updated));
        window.dispatchEvent(new CustomEvent('gdfa_settings_updated', { detail: updated }));
      } catch (storageErr) {}
      setMsg('Association settings successfully saved!');
      setTimeout(() => setMsg(''), 4000);
    } catch (err) {
      alert(err.message || 'Failed to update settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Association Settings..." />;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl text-gdfa-navy uppercase tracking-wide">
            General Site & Association Settings
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure official addresses, affiliation numbers, helpline contacts, and social media handles
          </p>
        </div>
      </div>

      {msg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 size={16} />
          <span>{msg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-8">
        {/* Section 1: Association Identity */}
        <div className="space-y-4">
          <h2 className="font-heading font-bold text-sm text-gdfa-navy uppercase tracking-wide border-b border-slate-100 pb-2">
            1. Association Identity & Affiliation Charter
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Association Name</label>
              <input
                type="text"
                name="association_name"
                value={settings?.association_name || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Registration Certificate Number</label>
              <input
                type="text"
                name="registration_no"
                value={settings?.registration_no || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Affiliated Governing Bodies</label>
              <input
                type="text"
                name="affiliated_to"
                value={settings?.affiliated_to || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Tagline / Motto</label>
              <input
                type="text"
                name="tagline"
                value={settings?.tagline || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Contact & Secretariat */}
        <div className="space-y-4">
          <h2 className="font-heading font-bold text-sm text-gdfa-navy uppercase tracking-wide border-b border-slate-100 pb-2">
            2. Secretariat Address & Office Contacts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Official Email</label>
              <input
                type="email"
                name="email"
                value={settings?.email || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Secretariat Telephone</label>
              <input
                type="text"
                name="phone"
                value={settings?.phone || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Office Hours</label>
              <input
                type="text"
                name="office_hours"
                value={settings?.office_hours || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Full Physical Address</label>
            <textarea
              rows={2}
              name="office_address"
              value={settings?.office_address || ''}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
            />
          </div>
        </div>

        {/* Section 3: Leadership Statements */}
        <div className="space-y-4">
          <h2 className="font-heading font-bold text-sm text-gdfa-navy uppercase tracking-wide border-b border-slate-100 pb-2">
            3. Leadership Statements (Homepage Display)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">President's Vision Statement</label>
              <textarea
                rows={3}
                name="president_message"
                value={settings?.president_message || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">General Secretary's Message</label>
              <textarea
                rows={3}
                name="secretary_message"
                value={settings?.secretary_message || ''}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl shadow-xs transition disabled:opacity-50"
          >
            <Save size={15} />
            <span>{saving ? 'Saving Settings...' : 'Save All Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

