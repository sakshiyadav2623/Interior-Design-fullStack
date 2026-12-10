import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  CalendarClock,
  CheckCircle2,
  Loader2,
  LogOut,
  MessageSquare,
  Settings,
  Trash2,
} from 'lucide-react';
import { useAuth } from '@/src/contexts/AuthContext';
import { ResilientImage } from '@/src/components/ResilientImage';
import { formatINR } from '@/src/data/sahacarahData';
import { supabase } from '@/src/lib/supabase';

interface ConsultationRow {
  id: string;
  property_type: string;
  location: string;
  area_sqft: number;
  budget_range: string;
  services: string[];
  estimated_min: number | null;
  estimated_max: number | null;
  status: string;
  admin_notes: string;
  created_at: string;
}

interface InquiryRow {
  id: string;
  subject: string;
  message: string;
  status: string;
  admin_reply: string;
  created_at: string;
}

interface SavedProjectRow {
  id: string;
  project_id: string;
  projects: {
    id: string;
    slug: string;
    title: string;
    category: string;
    location: string;
    after_image_url: string;
  } | null;
}

export const CustomerDashboard: React.FC = () => {
  const { user, profile, updateProfile, updatePassword, signOut } = useAuth();

  const [tab, setTab] = useState<
    'overview' | 'consultations' | 'inquiries' | 'saved' | 'settings'
  >('overview');
  const [consultations, setConsultations] = useState<ConsultationRow[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [savedProjects, setSavedProjects] = useState<SavedProjectRow[]>([]);
  const [loading, setLoading] = useState(true);

  // Settings state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<string | null>(null);
  const [profileErr, setProfileErr] = useState<string | null>(null);

  const [newPassword, setNewPassword] = useState('');
  const [savingPass, setSavingPass] = useState(false);
  const [passMsg, setPassMsg] = useState<string | null>(null);
  const [passErr, setPassErr] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setPhone(profile.phone || '');
      setCity(profile.city || '');
    }
  }, [profile]);

  const loadDashboardData = useCallback(async () => {
    if (!supabase || !user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const [{ data: cons }, { data: inqs }, { data: saved }] = await Promise.all([
      supabase
        .from('consultation_requests')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false }),
      supabase
        .from('customer_inquiries')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false }),
      supabase
        .from('saved_projects')
        .select('id, project_id, projects(id, slug, title, category, location, after_image_url)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false }),
    ]);

    if (cons) setConsultations(cons as ConsultationRow[]);
    if (inqs) setInquiries(inqs as InquiryRow[]);
    if (saved) setSavedProjects(saved as unknown as SavedProjectRow[]);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const removeSavedProject = async (savedId: string) => {
    if (!supabase || !user) return;
    const { error } = await supabase
      .from('saved_projects')
      .delete()
      .eq('id', savedId)
      .eq('user_id', user.id);
    if (!error) {
      setSavedProjects((prev) => prev.filter((s) => s.id !== savedId));
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg(null);
    setProfileErr(null);
    setSavingProfile(true);
    const { error } = await updateProfile({
      full_name: fullName,
      phone,
      city,
    });
    setSavingProfile(false);
    if (error) {
      setProfileErr(error);
    } else {
      setProfileMsg('Profile saved.');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassMsg(null);
    setPassErr(null);
    if (newPassword.length < 8) {
      setPassErr('Password must be at least 8 characters.');
      return;
    }
    setSavingPass(true);
    const { error } = await updatePassword(newPassword);
    setSavingPass(false);
    if (error) {
      setPassErr(error);
    } else {
      setPassMsg('Password updated successfully.');
      setNewPassword('');
    }
  };

  const displayName =
    profile?.full_name || user?.email?.split('@')[0] || 'Client';

  return (
    <div className="bg-[#FAF8F4] min-h-screen py-10 lg:py-14">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 space-y-8">
        {/* Welcome Header */}
        <div className="bg-[#1C1A17] text-[#FAF8F4] rounded-xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs text-[#B88B58] uppercase tracking-wider">
              Client Portal
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-1">
              Welcome back, {displayName}
            </h1>
            <p className="text-xs text-[#C4BCB2] mt-1">
              {user?.email} · Private account workspace
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/pricing"
              className="px-4 py-2.5 rounded-md bg-[#B88B58] text-[#1C1A17] text-xs font-semibold hover:bg-[#C8A67D]"
            >
              New Cost Estimate
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-white/20 text-xs font-medium text-[#FAF8F4] hover:bg-white/10"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#E5DEC9] pb-4">
          {(
            [
              ['overview', 'Overview'],
              ['consultations', `Consultations (${consultations.length})`],
              ['inquiries', `Inquiries (${inquiries.length})`],
              ['saved', `Saved Projects (${savedProjects.length})`],
              ['settings', 'Profile & Settings'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-4 py-2 rounded-md text-xs font-medium transition-colors ${
                tab === key
                  ? 'bg-[#1C1A17] text-[#FAF8F4]'
                  : 'bg-[#F2EDE4] text-[#5B534B] hover:text-[#1C1A17]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-10 flex items-center gap-3 text-sm text-[#5B534B]">
            <Loader2 className="w-5 h-5 animate-spin text-[#9A7448]" />
            <span>Loading your account records...</span>
          </div>
        ) : (
          <>
            {tab === 'overview' && (
              <div className="space-y-8">
                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="bg-white border border-[#E5DEC9] rounded-xl p-6">
                    <div className="flex items-center justify-between text-xs text-[#787067]">
                      <span>Consultation Bookings</span>
                      <CalendarClock className="w-4 h-4 text-[#9A7448]" />
                    </div>
                    <p className="font-display text-4xl font-semibold text-[#1C1A17] mt-2 tabular-nums">
                      {consultations.length}
                    </p>
                  </div>
                  <div className="bg-white border border-[#E5DEC9] rounded-xl p-6">
                    <div className="flex items-center justify-between text-xs text-[#787067]">
                      <span>Direct Inquiries</span>
                      <MessageSquare className="w-4 h-4 text-[#9A7448]" />
                    </div>
                    <p className="font-display text-4xl font-semibold text-[#1C1A17] mt-2 tabular-nums">
                      {inquiries.length}
                    </p>
                  </div>
                  <div className="bg-white border border-[#E5DEC9] rounded-xl p-6">
                    <div className="flex items-center justify-between text-xs text-[#787067]">
                      <span>Saved Projects</span>
                      <Bookmark className="w-4 h-4 text-[#9A7448]" />
                    </div>
                    <p className="font-display text-4xl font-semibold text-[#1C1A17] mt-2 tabular-nums">
                      {savedProjects.length}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4">
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                    Account Profile Summary
                  </h2>
                  <div className="grid sm:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-[#787067]">Full Name</p>
                      <p className="font-medium text-[#1C1A17] mt-0.5">
                        {profile?.full_name || 'Not set'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#787067]">Email</p>
                      <p className="font-medium text-[#1C1A17] mt-0.5 break-all">
                        {user?.email}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#787067]">Phone</p>
                      <p className="font-medium text-[#1C1A17] mt-0.5">
                        {profile?.phone || 'Not set'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#787067]">City / Locality</p>
                      <p className="font-medium text-[#1C1A17] mt-0.5">
                        {profile?.city || 'Not set'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === 'consultations' && (
              <div className="space-y-4">
                {consultations.length === 0 ? (
                  <div className="bg-white border border-[#E5DEC9] rounded-xl p-10 text-center space-y-3">
                    <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                      No Consultation Requests Yet
                    </h2>
                    <p className="text-sm text-[#5B534B]">
                      Use our Cost Calculator or Contact Booking Wizard to
                      request a site visit and quotation.
                    </p>
                    <Link
                      to="/contact"
                      className="inline-block px-5 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium"
                    >
                      Book Consultation
                    </Link>
                  </div>
                ) : (
                  consultations.map((c) => (
                    <div
                      key={c.id}
                      className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-xs text-[#787067] font-mono">
                            {new Date(c.created_at).toLocaleDateString('en-IN')} ·{' '}
                            {c.location}
                          </p>
                          <h3 className="font-display text-2xl font-semibold text-[#1C1A17]">
                            {c.property_type} ({c.area_sqft} sq. ft.)
                          </h3>
                        </div>
                        <span className="text-xs font-mono uppercase px-3 py-1 rounded bg-[#F2EDE4] text-[#1C1A17] border border-[#E5DEC9]">
                          Status: {c.status}
                        </span>
                      </div>

                      <div className="text-xs text-[#5B534B] flex flex-wrap gap-x-6 gap-y-1">
                        <span>Budget: {c.budget_range || 'Calculated'}</span>
                        {c.estimated_min && c.estimated_max && (
                          <span className="font-mono tabular-nums">
                            Estimate: {formatINR(c.estimated_min)} –{' '}
                            {formatINR(c.estimated_max)}
                          </span>
                        )}
                      </div>

                      {Array.isArray(c.services) && c.services.length > 0 && (
                        <p className="text-xs text-[#5B534B]">
                          <strong>Scope:</strong> {c.services.join(' · ')}
                        </p>
                      )}

                      {c.admin_notes && (
                        <div className="bg-[#FAF8F4] border border-[#E5DEC9] rounded-md p-3 text-xs text-[#1C1A17]">
                          <strong>Team Update:</strong> {c.admin_notes}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === 'inquiries' && (
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="bg-white border border-[#E5DEC9] rounded-xl p-10 text-center space-y-3">
                    <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                      No Direct Inquiries Found
                    </h2>
                    <Link
                      to="/contact"
                      className="inline-block px-5 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium"
                    >
                      Send an Inquiry
                    </Link>
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-2xl font-semibold text-[#1C1A17]">
                          {inq.subject}
                        </h3>
                        <span className="text-xs font-mono uppercase px-3 py-1 rounded bg-[#F2EDE4] text-[#1C1A17] border border-[#E5DEC9]">
                          {inq.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-sm text-[#5B534B]">{inq.message}</p>
                      {inq.admin_reply && (
                        <div className="bg-[#FAF8F4] border border-[#E5DEC9] rounded-md p-3 text-xs text-[#1C1A17]">
                          <strong>Sahacarah Reply:</strong> {inq.admin_reply}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === 'saved' && (
              <div className="grid md:grid-cols-3 gap-6">
                {savedProjects.length === 0 ? (
                  <div className="md:col-span-3 bg-white border border-[#E5DEC9] rounded-xl p-10 text-center space-y-3">
                    <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                      No Saved Projects
                    </h2>
                    <p className="text-sm text-[#5B534B]">
                      Browse the Project Gallery and click Save on transformations
                      you want to reference.
                    </p>
                    <Link
                      to="/gallery"
                      className="inline-block px-5 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium"
                    >
                      Explore Gallery
                    </Link>
                  </div>
                ) : (
                  savedProjects.map(
                    (s) =>
                      s.projects && (
                        <div
                          key={s.id}
                          className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden flex flex-col justify-between"
                        >
                          <div>
                            <div className="aspect-[4/3] bg-[#2B2723]">
                              <ResilientImage
                                src={s.projects.after_image_url}
                                alt={s.projects.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="p-5">
                              <p className="text-xs text-[#787067]">
                                {s.projects.category} · {s.projects.location}
                              </p>
                              <h3 className="font-display text-xl font-semibold text-[#1C1A17] mt-1">
                                {s.projects.title}
                              </h3>
                            </div>
                          </div>
                          <div className="px-5 pb-5 flex items-center justify-between gap-2">
                            <Link
                              to={`/gallery/${s.projects.slug}`}
                              className="text-xs font-medium text-[#9A7448] hover:underline"
                            >
                              View Project →
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeSavedProject(s.id)}
                              className="text-xs text-[#8F2D2D] inline-flex items-center gap-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Remove
                            </button>
                          </div>
                        </div>
                      )
                  )
                )}
              </div>
            )}

            {tab === 'settings' && (
              <div className="grid md:grid-cols-2 gap-8">
                <form
                  onSubmit={handleSaveProfile}
                  className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4"
                >
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-[#9A7448]" />
                    <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                      Profile Information
                    </h2>
                  </div>

                  {profileErr && (
                    <p className="text-xs text-[#8F2D2D]">{profileErr}</p>
                  )}
                  {profileMsg && (
                    <p className="text-xs text-[#2B5A3A] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      {profileMsg}
                    </p>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                      City / Locality
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="px-5 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723] disabled:opacity-50"
                  >
                    {savingProfile ? 'Saving...' : 'Save Profile'}
                  </button>
                </form>

                <form
                  onSubmit={handleChangePassword}
                  className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4 h-fit"
                >
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                    Change Account Password
                  </h2>
                  {passErr && (
                    <p className="text-xs text-[#8F2D2D]">{passErr}</p>
                  )}
                  {passMsg && (
                    <p className="text-xs text-[#2B5A3A] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      {passMsg}
                    </p>
                  )}
                  <div>
                    <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                      New Password (min 8 chars)
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={savingPass}
                    className="px-5 py-2.5 rounded-md border border-[#1C1A17] text-[#1C1A17] text-sm font-medium hover:bg-[#F2EDE4] disabled:opacity-50"
                  >
                    {savingPass ? 'Updating...' : 'Update Password'}
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
