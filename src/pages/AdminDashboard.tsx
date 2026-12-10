import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { formatINR } from '@/src/data/sahacarahData';
import { supabase } from '@/src/lib/supabase';

type AdminTab =
  | 'consultations'
  | 'inquiries'
  | 'projects'
  | 'services'
  | 'products'
  | 'calculator'
  | 'customers'
  | 'settings';

interface ConsultationRecord {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  property_type: string;
  location: string;
  area_sqft: number;
  budget_range: string;
  services: string[];
  status: string;
  admin_notes: string;
  created_at: string;
}

interface InquiryRecord {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  admin_reply: string;
  created_at: string;
}

interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  area: string;
  duration: string;
}

interface ServiceRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  starting_price: number | null;
  unit: string;
}

interface ProductRecord {
  id: string;
  slug: string;
  name: string;
  category: string;
  starting_price: number;
  unit: string;
}

interface PricingConfigRecord {
  id: string;
  config_key: string;
  label: string;
  value_json: Record<string, unknown>;
}

interface CalcOptionRecord {
  id: string;
  scope_type: string;
  label: string;
  price_or_rate: number | null;
  unit: string;
}

interface CustomerRecord {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  city: string;
  role: string;
}

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export const AdminDashboard: React.FC = () => {
  const [tab, setTab] = useState<AdminTab>('consultations');
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Records
  const [consultations, setConsultations] = useState<ConsultationRecord[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [pricingConfigs, setPricingConfigs] = useState<PricingConfigRecord[]>([]);
  const [calcOptions, setCalcOptions] = useState<CalcOptionRecord[]>([]);
  const [customers, setCustomers] = useState<CustomerRecord[]>([]);
  const [companyInfoJson, setCompanyInfoJson] = useState('');

  // New project form + Storage upload
  const [newProj, setNewProj] = useState({
    title: '',
    category: 'Residential',
    location: '',
    area: '',
    duration: '',
    description: '',
    before_image_url: '',
    after_image_url: '',
  });
  const [uploadingBefore, setUploadingBefore] = useState(false);
  const [uploadingAfter, setUploadingAfter] = useState(false);

  // New service form
  const [newSvc, setNewSvc] = useState({
    title: '',
    category: 'residential',
    summary: '',
    starting_price: '',
    unit: '',
  });

  // New product form
  const [newProd, setNewProd] = useState({
    name: '',
    category: 'Residential Interior',
    starting_price: '',
    unit: '',
    specifications: '',
    material_details: '',
  });

  const loadAll = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setErrorMessage(null);

    const [
      { data: cData, error: cErr },
      { data: iData },
      { data: pData },
      { data: sData },
      { data: prData },
      { data: cfgData },
      { data: optData },
      { data: profData },
      { data: roleData },
      { data: wsData },
    ] = await Promise.all([
      supabase
        .from('consultation_requests')
        .select('*')
        .order('created_at', { ascending: false }),
      supabase
        .from('customer_inquiries')
        .select('*')
        .order('created_at', { ascending: false }),
      supabase
        .from('projects')
        .select('*')
        .order('display_order', { ascending: true }),
      supabase
        .from('services')
        .select('*')
        .order('display_order', { ascending: true }),
      supabase
        .from('products')
        .select('*')
        .order('display_order', { ascending: true }),
      supabase
        .from('pricing_configs')
        .select('*')
        .order('display_order', { ascending: true }),
      supabase
        .from('calculator_options')
        .select('*')
        .order('display_order', { ascending: true }),
      supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false }),
      supabase.from('user_roles').select('*'),
      supabase
        .from('website_settings')
        .select('*')
        .eq('setting_key', 'company_info')
        .maybeSingle(),
    ]);

    if (cErr) {
      setErrorMessage(cErr.message);
    }

    setConsultations((cData ?? []) as ConsultationRecord[]);
    setInquiries((iData ?? []) as InquiryRecord[]);
    setProjects((pData ?? []) as ProjectRecord[]);
    setServices((sData ?? []) as ServiceRecord[]);
    setProducts((prData ?? []) as ProductRecord[]);
    setPricingConfigs((cfgData ?? []) as PricingConfigRecord[]);
    setCalcOptions((optData ?? []) as CalcOptionRecord[]);

    const roleMap = new Map(
      ((roleData ?? []) as { user_id: string; role: string }[]).map((r) => [
        r.user_id,
        r.role,
      ])
    );
    setCustomers(
      ((profData ?? []) as Omit<CustomerRecord, 'role'>[]).map((p) => ({
        ...p,
        role: roleMap.get(p.id) ?? 'customer',
      }))
    );

    if (wsData?.setting_value) {
      setCompanyInfoJson(JSON.stringify(wsData.setting_value, null, 2));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const notify = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 4000);
  };

  const handleUploadImage = async (
    file: File,
    field: 'before_image_url' | 'after_image_url'
  ) => {
    if (!supabase) return;
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setErrorMessage('Please upload a JPG, PNG, or WEBP image.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setErrorMessage('Image file size must be 10 MB or smaller.');
      return;
    }

    if (field === 'before_image_url') setUploadingBefore(true);
    else setUploadingAfter(true);
    setErrorMessage(null);

    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const path = `projects/${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from('sahacarah-media')
        .upload(path, file, { upsert: false, contentType: file.type });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('sahacarah-media')
        .getPublicUrl(path);

      setNewProj((prev) => ({
        ...prev,
        [field]: urlData.publicUrl,
      }));
      notify('Image uploaded to Supabase Storage.');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Storage upload failed.'
      );
    } finally {
      setUploadingBefore(false);
      setUploadingAfter(false);
    }
  };

  const updateConsultationStatus = async (
    id: string,
    status: string,
    admin_notes: string
  ) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('consultation_requests')
      .update({ status, admin_notes })
      .eq('id', id);
    if (error) {
      setErrorMessage(error.message);
    } else {
      notify('Consultation updated.');
      loadAll();
    }
  };

  const updateInquiryStatus = async (
    id: string,
    status: string,
    admin_reply: string
  ) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('customer_inquiries')
      .update({ status, admin_reply })
      .eq('id', id);
    if (error) {
      setErrorMessage(error.message);
    } else {
      notify('Inquiry updated.');
      loadAll();
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    const slug = `${newProj.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-${Date.now().toString().slice(-4)}`;

    const { error } = await supabase.from('projects').insert({
      slug,
      title: newProj.title,
      category: newProj.category,
      location: newProj.location,
      area: newProj.area,
      duration: newProj.duration,
      description: newProj.description,
      before_image_url:
        newProj.before_image_url || '/images/sahacarah/before-living.jpg',
      after_image_url:
        newProj.after_image_url || '/images/sahacarah/after-living.jpg',
      display_order: projects.length + 1,
    });
    if (error) {
      setErrorMessage(error.message);
      return;
    }
    setNewProj({
      title: '',
      category: 'Residential',
      location: '',
      area: '',
      duration: '',
      description: '',
      before_image_url: '',
      after_image_url: '',
    });
    notify('Project created.');
    loadAll();
  };

  const handleDeleteProject = async (id: string) => {
    if (!supabase) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) setErrorMessage(error.message);
    else {
      notify('Project removed.');
      loadAll();
    }
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    const slug = `${newSvc.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-${Date.now().toString().slice(-4)}`;
    const { error } = await supabase.from('services').insert({
      slug,
      title: newSvc.title,
      category: newSvc.category,
      summary: newSvc.summary,
      starting_price: newSvc.starting_price
        ? Number(newSvc.starting_price)
        : null,
      unit: newSvc.unit,
      image_url: '/images/sahacarah/hero-interior.jpg',
      display_order: services.length + 1,
    });
    if (error) setErrorMessage(error.message);
    else {
      setNewSvc({
        title: '',
        category: 'residential',
        summary: '',
        starting_price: '',
        unit: '',
      });
      notify('Service added.');
      loadAll();
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!supabase) return;
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) setErrorMessage(error.message);
    else {
      notify('Service removed.');
      loadAll();
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    const slug = `${newProd.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-${Date.now().toString().slice(-4)}`;
    const { error } = await supabase.from('products').insert({
      slug,
      name: newProd.name,
      category: newProd.category,
      starting_price: Number(newProd.starting_price),
      unit: newProd.unit,
      specifications: newProd.specifications,
      material_details: newProd.material_details,
      image_url: '/images/sahacarah/hero-interior.jpg',
      display_order: products.length + 1,
    });
    if (error) setErrorMessage(error.message);
    else {
      setNewProd({
        name: '',
        category: 'Residential Interior',
        starting_price: '',
        unit: '',
        specifications: '',
        material_details: '',
      });
      notify('Product pricing item added.');
      loadAll();
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!supabase) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) setErrorMessage(error.message);
    else {
      notify('Product pricing item removed.');
      loadAll();
    }
  };

  const handleUpdateProductPrice = async (id: string, price: number) => {
    if (!supabase || Number.isNaN(price) || price < 0) return;
    const { error } = await supabase
      .from('products')
      .update({ starting_price: price })
      .eq('id', id);
    if (error) setErrorMessage(error.message);
    else notify('Product price updated.');
  };

  const handleUpdateCalcOptionRate = async (id: string, rate: number) => {
    if (!supabase || Number.isNaN(rate) || rate < 0) return;
    const { error } = await supabase
      .from('calculator_options')
      .update({ price_or_rate: rate })
      .eq('id', id);
    if (error) setErrorMessage(error.message);
    else notify('Calculator rate updated.');
  };

  const handleSaveWebsiteSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    try {
      const parsed = JSON.parse(companyInfoJson);
      const { error } = await supabase
        .from('website_settings')
        .upsert(
          { setting_key: 'company_info', setting_value: parsed },
          { onConflict: 'setting_key' }
        );
      if (error) throw error;
      notify('Website settings saved.');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Invalid JSON format.'
      );
    }
  };

  const tabs: { key: AdminTab; label: string }[] = [
    { key: 'consultations', label: `Consultations (${consultations.length})` },
    { key: 'inquiries', label: `Inquiries (${inquiries.length})` },
    { key: 'projects', label: `Projects (${projects.length})` },
    { key: 'services', label: `Services (${services.length})` },
    { key: 'products', label: `Product Pricing (${products.length})` },
    { key: 'calculator', label: 'Calculator Rates' },
    { key: 'customers', label: `Customers (${customers.length})` },
    { key: 'settings', label: 'Website Settings' },
  ];

  return (
    <div className="bg-[#FAF8F4] min-h-screen py-10 lg:py-14">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 space-y-8">
        <div className="bg-[#1C1A17] text-[#FAF8F4] rounded-xl p-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-lg bg-[#2B2723] border border-[#9A7448]/50 flex items-center justify-center text-[#B88B58]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#B88B58] uppercase tracking-wider">
                Role-Verified Operations Console
              </p>
              <h1 className="font-display text-3xl font-semibold">
                Sahacarah Admin Dashboard
              </h1>
            </div>
          </div>
          <p className="text-xs text-[#C4BCB2]">
            Protected by Supabase RLS &amp; user_roles verification
          </p>
        </div>

        {statusMessage && (
          <div className="rounded-md border border-[#2B5A3A]/30 bg-[#F2F8F4] px-4 py-3 text-xs text-[#2B5A3A] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="rounded-md border border-[#8F2D2D]/30 bg-[#FDF3F3] px-4 py-3 text-xs text-[#8F2D2D]">
            {errorMessage}
          </div>
        )}

        <div className="flex flex-wrap gap-2 border-b border-[#E5DEC9] pb-4">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors ${
                tab === t.key
                  ? 'bg-[#1C1A17] text-[#FAF8F4]'
                  : 'bg-[#F2EDE4] text-[#5B534B] hover:text-[#1C1A17]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-10 flex items-center gap-3 text-sm text-[#5B534B]">
            <Loader2 className="w-5 h-5 animate-spin text-[#9A7448]" />
            <span>Loading records from Supabase...</span>
          </div>
        ) : (
          <>
            {tab === 'consultations' && (
              <div className="space-y-4">
                {consultations.length === 0 ? (
                  <p className="bg-white border border-[#E5DEC9] rounded-xl p-8 text-sm text-[#5B534B]">
                    No consultation requests submitted yet.
                  </p>
                ) : (
                  consultations.map((c) => (
                    <div
                      key={c.id}
                      className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-3"
                    >
                      <div className="flex flex-wrap justify-between gap-4">
                        <div>
                          <p className="text-xs font-mono text-[#787067]">
                            {new Date(c.created_at).toLocaleString('en-IN')}
                          </p>
                          <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                            {c.full_name} — {c.property_type} ({c.area_sqft} sq.
                            ft.)
                          </h2>
                          <p className="text-xs text-[#5B534B] mt-1">
                            {c.phone} · {c.email} · {c.location}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            defaultValue={c.status}
                            onChange={(e) =>
                              updateConsultationStatus(
                                c.id,
                                e.target.value,
                                c.admin_notes || ''
                              )
                            }
                            className="px-3 py-1.5 rounded border border-[#D8CFC0] text-xs bg-white"
                          >
                            {[
                              'pending',
                              'reviewed',
                              'scheduled',
                              'quoted',
                              'completed',
                              'cancelled',
                            ].map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <p className="text-xs text-[#5B534B]">
                        Budget: {c.budget_range} · Services:{' '}
                        {Array.isArray(c.services) ? c.services.join(', ') : ''}
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          defaultValue={c.admin_notes || ''}
                          placeholder="Add internal/client status note and press Enter..."
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              updateConsultationStatus(
                                c.id,
                                c.status,
                                (e.target as HTMLInputElement).value
                              );
                            }
                          }}
                          className="flex-1 px-3 py-1.5 rounded border border-[#D8CFC0] text-xs"
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === 'inquiries' && (
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <p className="bg-white border border-[#E5DEC9] rounded-xl p-8 text-sm text-[#5B534B]">
                    No direct customer inquiries yet.
                  </p>
                ) : (
                  inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-3"
                    >
                      <div className="flex flex-wrap justify-between gap-4">
                        <div>
                          <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                            {inq.subject}
                          </h2>
                          <p className="text-xs text-[#5B534B]">
                            {inq.full_name} · {inq.phone} · {inq.email}
                          </p>
                        </div>
                        <select
                          defaultValue={inq.status}
                          onChange={(e) =>
                            updateInquiryStatus(
                              inq.id,
                              e.target.value,
                              inq.admin_reply || ''
                            )
                          }
                          className="px-3 py-1.5 rounded border border-[#D8CFC0] text-xs bg-white"
                        >
                          <option value="new">new</option>
                          <option value="in_progress">in_progress</option>
                          <option value="resolved">resolved</option>
                        </select>
                      </div>
                      <p className="text-sm text-[#5B534B]">{inq.message}</p>
                      <input
                        type="text"
                        defaultValue={inq.admin_reply || ''}
                        placeholder="Write reply to client and press Enter..."
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            updateInquiryStatus(
                              inq.id,
                              inq.status,
                              (e.target as HTMLInputElement).value
                            );
                          }
                        }}
                        className="w-full px-3 py-1.5 rounded border border-[#D8CFC0] text-xs"
                      />
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === 'projects' && (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <form
                  onSubmit={handleAddProject}
                  className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-3.5"
                >
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                    Add Project &amp; Upload Media
                  </h2>
                  <input
                    type="text"
                    required
                    placeholder="Project Title"
                    value={newProj.title}
                    onChange={(e) =>
                      setNewProj({ ...newProj, title: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <select
                      value={newProj.category}
                      onChange={(e) =>
                        setNewProj({ ...newProj, category: e.target.value })
                      }
                      className="px-3 py-2 rounded border border-[#D8CFC0] text-sm bg-white"
                    >
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                    <input
                      type="text"
                      required
                      placeholder="Location (e.g. Salt Lake)"
                      value={newProj.location}
                      onChange={(e) =>
                        setNewProj({ ...newProj, location: e.target.value })
                      }
                      className="px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Area (e.g. 180 sq ft)"
                      value={newProj.area}
                      onChange={(e) =>
                        setNewProj({ ...newProj, area: e.target.value })
                      }
                      className="px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Duration (e.g. 25 days)"
                      value={newProj.duration}
                      onChange={(e) =>
                        setNewProj({ ...newProj, duration: e.target.value })
                      }
                      className="px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Project description"
                    value={newProj.description}
                    onChange={(e) =>
                      setNewProj({ ...newProj, description: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded border border-[#D8CFC0] text-sm resize-none"
                  />

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <label className="flex flex-col items-center justify-center p-3 rounded border border-dashed border-[#D8CFC0] text-xs text-[#5B534B] cursor-pointer hover:bg-[#FAF8F4]">
                      <Upload className="w-4 h-4 text-[#9A7448] mb-1" />
                      <span>
                        {uploadingBefore
                          ? 'Uploading...'
                          : newProj.before_image_url
                            ? 'Before Uploaded ✓'
                            : 'Upload Before Photo'}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleUploadImage(file, 'before_image_url');
                        }}
                      />
                    </label>
                    <label className="flex flex-col items-center justify-center p-3 rounded border border-dashed border-[#D8CFC0] text-xs text-[#5B534B] cursor-pointer hover:bg-[#FAF8F4]">
                      <Upload className="w-4 h-4 text-[#9A7448] mb-1" />
                      <span>
                        {uploadingAfter
                          ? 'Uploading...'
                          : newProj.after_image_url
                            ? 'After Uploaded ✓'
                            : 'Upload After Photo'}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleUploadImage(file, 'after_image_url');
                        }}
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium"
                  >
                    <Plus className="w-4 h-4" />
                    Save Project
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {projects.length === 0 ? (
                    <p className="bg-white border border-[#E5DEC9] rounded-xl p-8 text-sm text-[#5B534B]">
                      No projects loaded from Supabase yet. Run migration 003 to
                      seed verified Sahacarah projects.
                    </p>
                  ) : (
                    projects.map((p) => (
                      <div
                        key={p.id}
                        className="bg-white border border-[#E5DEC9] rounded-xl p-4 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-xs text-[#787067]">
                            {p.category} · {p.location} · {p.area}
                          </p>
                          <h3 className="font-display text-xl font-semibold text-[#1C1A17]">
                            {p.title}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(p.id)}
                          aria-label={`Delete ${p.title}`}
                          className="p-2 text-[#8F2D2D] hover:bg-[#FDF3F3] rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {tab === 'services' && (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <form
                  onSubmit={handleAddService}
                  className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-3.5"
                >
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                    Add Service Scope
                  </h2>
                  <input
                    type="text"
                    required
                    placeholder="Service Title"
                    value={newSvc.title}
                    onChange={(e) =>
                      setNewSvc({ ...newSvc, title: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                  />
                  <select
                    value={newSvc.category}
                    onChange={(e) =>
                      setNewSvc({ ...newSvc, category: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded border border-[#D8CFC0] text-sm bg-white"
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="construction">Construction</option>
                  </select>
                  <textarea
                    rows={2}
                    required
                    placeholder="Summary"
                    value={newSvc.summary}
                    onChange={(e) =>
                      setNewSvc({ ...newSvc, summary: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      placeholder="Starting Price (INR)"
                      value={newSvc.starting_price}
                      onChange={(e) =>
                        setNewSvc({ ...newSvc, starting_price: e.target.value })
                      }
                      className="px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Unit (e.g. per sq. ft.)"
                      value={newSvc.unit}
                      onChange={(e) =>
                        setNewSvc({ ...newSvc, unit: e.target.value })
                      }
                      className="px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium"
                  >
                    Add Service
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {services.length === 0 ? (
                    <p className="bg-white border border-[#E5DEC9] rounded-xl p-8 text-sm text-[#5B534B]">
                      No services loaded from Supabase yet. Run migration 003 to
                      seed verified Sahacarah services.
                    </p>
                  ) : (
                    services.map((s) => (
                      <div
                        key={s.id}
                        className="bg-white border border-[#E5DEC9] rounded-xl p-4 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-xs text-[#787067] capitalize">
                            {s.category}
                          </p>
                          <h3 className="font-display text-xl font-semibold text-[#1C1A17]">
                            {s.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#9A7448] tabular-nums">
                            {s.starting_price
                              ? `${formatINR(Number(s.starting_price))} ${s.unit}`
                              : s.unit || 'Quote'}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteService(s.id)}
                            aria-label={`Delete ${s.title}`}
                            className="p-2 text-[#8F2D2D] hover:bg-[#FDF3F3] rounded"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {tab === 'products' && (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <form
                  onSubmit={handleAddProduct}
                  className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-3.5"
                >
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                    Add Product Pricing Item
                  </h2>
                  <input
                    type="text"
                    required
                    placeholder="Product Name"
                    value={newProd.name}
                    onChange={(e) =>
                      setNewProd({ ...newProd, name: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                  />
                  <select
                    value={newProd.category}
                    onChange={(e) =>
                      setNewProd({ ...newProd, category: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded border border-[#D8CFC0] text-sm bg-white"
                  >
                    <option value="Residential Interior">
                      Residential Interior
                    </option>
                    <option value="Commercial Interior">
                      Commercial Interior
                    </option>
                    <option value="Construction">Construction</option>
                  </select>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      required
                      placeholder="Starting Price"
                      value={newProd.starting_price}
                      onChange={(e) =>
                        setNewProd({
                          ...newProd,
                          starting_price: e.target.value,
                        })
                      }
                      className="px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Unit (e.g. per sq. ft.)"
                      value={newProd.unit}
                      onChange={(e) =>
                        setNewProd({ ...newProd, unit: e.target.value })
                      }
                      className="px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Specifications"
                    value={newProd.specifications}
                    onChange={(e) =>
                      setNewProd({ ...newProd, specifications: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Material Details"
                    value={newProd.material_details}
                    onChange={(e) =>
                      setNewProd({
                        ...newProd,
                        material_details: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded border border-[#D8CFC0] text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium"
                  >
                    Add Product Item
                  </button>
                </form>

                <div className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-xl overflow-x-auto">
                  {products.length === 0 ? (
                    <p className="p-8 text-sm text-[#5B534B]">
                      No product pricing items loaded from Supabase yet.
                    </p>
                  ) : (
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#F2EDE4] text-[#1C1A17]">
                        <tr>
                          <th className="p-3">Product</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Price (INR)</th>
                          <th className="p-3">Unit</th>
                          <th className="p-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F2EDE4]">
                        {products.map((p) => (
                          <tr key={p.id}>
                            <td className="p-3 font-medium text-[#1C1A17]">
                              {p.name}
                            </td>
                            <td className="p-3 text-[#5B534B]">{p.category}</td>
                            <td className="p-3">
                              <input
                                type="number"
                                defaultValue={p.starting_price}
                                onBlur={(e) =>
                                  handleUpdateProductPrice(
                                    p.id,
                                    Number(e.target.value)
                                  )
                                }
                                className="w-28 px-2 py-1 rounded border border-[#D8CFC0] font-mono tabular-nums"
                              />
                            </td>
                            <td className="p-3 text-[#5B534B]">{p.unit}</td>
                            <td className="p-3 text-right">
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(p.id)}
                                aria-label={`Delete ${p.name}`}
                                className="p-1.5 text-[#8F2D2D] hover:bg-[#FDF3F3] rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}

            {tab === 'calculator' && (
              <div className="space-y-6">
                <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4">
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                    Calculator Options &amp; Base Rates
                  </h2>
                  <p className="text-xs text-[#5B534B]">
                    Edit a rate and click outside the input to update it in
                    Supabase.
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#F2EDE4]">
                        <tr>
                          <th className="p-3">Scope</th>
                          <th className="p-3">Label</th>
                          <th className="p-3">Rate / Price (INR)</th>
                          <th className="p-3">Unit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F2EDE4]">
                        {calcOptions.map((opt) => (
                          <tr key={opt.id}>
                            <td className="p-3 capitalize text-[#787067]">
                              {opt.scope_type}
                            </td>
                            <td className="p-3 font-medium text-[#1C1A17]">
                              {opt.label}
                            </td>
                            <td className="p-3">
                              {opt.price_or_rate !== null ? (
                                <input
                                  type="number"
                                  defaultValue={opt.price_or_rate}
                                  onBlur={(e) =>
                                    handleUpdateCalcOptionRate(
                                      opt.id,
                                      Number(e.target.value)
                                    )
                                  }
                                  className="w-28 px-2 py-1 rounded border border-[#D8CFC0] font-mono tabular-nums"
                                />
                              ) : (
                                <span className="text-[#787067]">
                                  Measured quote
                                </span>
                              )}
                            </td>
                            <td className="p-3 text-[#5B534B]">{opt.unit}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#1C1A17]">
                    Active Formula &amp; Tier Multipliers ({pricingConfigs.length}{' '}
                    configs)
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-3 text-xs">
                    {pricingConfigs.map((cfg) => (
                      <div
                        key={cfg.id}
                        className="border border-[#E5DEC9] rounded p-3 bg-[#FAF8F4]"
                      >
                        <p className="font-semibold text-[#1C1A17]">
                          {cfg.label}
                        </p>
                        <pre className="mt-1 font-mono text-[11px] text-[#5B534B] overflow-x-auto">
                          {JSON.stringify(cfg.value_json)}
                        </pre>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'customers' && (
              <div className="bg-white border border-[#E5DEC9] rounded-xl overflow-x-auto">
                {customers.length === 0 ? (
                  <p className="p-8 text-sm text-[#5B534B]">
                    No registered customers yet.
                  </p>
                ) : (
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F2EDE4] text-[#1C1A17]">
                      <tr>
                        <th className="p-3.5">Name</th>
                        <th className="p-3.5">Email</th>
                        <th className="p-3.5">Phone</th>
                        <th className="p-3.5">City</th>
                        <th className="p-3.5">Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2EDE4]">
                      {customers.map((cust) => (
                        <tr key={cust.id}>
                          <td className="p-3.5 font-medium text-[#1C1A17]">
                            {cust.full_name || '—'}
                          </td>
                          <td className="p-3.5 text-[#5B534B]">{cust.email}</td>
                          <td className="p-3.5 text-[#5B534B]">
                            {cust.phone || '—'}
                          </td>
                          <td className="p-3.5 text-[#5B534B]">
                            {cust.city || '—'}
                          </td>
                          <td className="p-3.5 font-mono uppercase text-[#9A7448]">
                            {cust.role}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {tab === 'settings' && (
              <form
                onSubmit={handleSaveWebsiteSettings}
                className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4 max-w-3xl"
              >
                <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                  Company &amp; Website Settings (JSON)
                </h2>
                <textarea
                  rows={12}
                  value={companyInfoJson}
                  onChange={(e) => setCompanyInfoJson(e.target.value)}
                  className="w-full p-3 rounded border border-[#D8CFC0] font-mono text-xs"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium"
                >
                  Save Website Settings
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};
