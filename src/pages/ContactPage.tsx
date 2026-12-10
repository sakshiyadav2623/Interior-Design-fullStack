import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { z } from 'zod';
import { useAuth } from '@/src/contexts/AuthContext';
import {
  COMPANY_INFO,
  CONTACT_BUDGET_RANGES,
  CONTACT_PROPERTY_TYPES,
  CONTACT_SERVICE_OPTIONS,
} from '@/src/data/sahacarahData';
import { supabase } from '@/src/lib/supabase';

const bookingSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  phone: z.string().trim().min(8, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  propertyType: z.string().min(1, 'Select a property type.'),
  location: z.string().trim().min(2, 'Enter project location.'),
  area: z.coerce
    .number()
    .min(50, 'Area must be at least 50 sq. ft.')
    .max(50000),
  budget: z.string().min(1, 'Select a budget range.'),
  services: z.array(z.string()).min(1, 'Select at least one service.'),
  startDate: z.string().optional(),
  designStyle: z.string().trim().max(3000).optional(),
});

const directInquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  phone: z.string().trim().min(8, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email.'),
  subject: z.string().trim().min(3, 'Please enter a subject.'),
  message: z.string().trim().min(10, 'Please enter at least 10 characters.'),
});

export const ContactPage: React.FC = () => {
  const { user, profile } = useAuth();

  // 5-Step Consultation Request Wizard
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    propertyType: '',
    location: '',
    area: '',
    budget: '',
    services: [] as string[],
    startDate: '',
    designStyle: '',
  });

  // Direct Message Form
  const [inqSubject, setInqSubject] = useState('');
  const [inqMessage, setInqMessage] = useState('');
  const [inqSubmitting, setInqSubmitting] = useState(false);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);
  const [inqError, setInqError] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || profile.full_name || '',
        phone: prev.phone || profile.phone || '',
        email: prev.email || profile.email || user?.email || '',
        location: prev.location || profile.city || '',
      }));
    } else if (user?.email) {
      setForm((prev) => ({ ...prev, email: prev.email || user.email || '' }));
    }
  }, [profile, user]);

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const canProceedStep = () => {
    if (step === 1)
      return form.name.trim() && form.phone.trim() && form.email.trim();
    if (step === 2)
      return form.propertyType && form.location.trim() && form.area.trim();
    if (step === 3) return Boolean(form.budget);
    if (step === 4) return form.services.length > 0;
    return true;
  };

  const handleConsultationSubmit = async () => {
    if (submitting) return;
    setBookingError(null);

    const parsed = bookingSchema.safeParse(form);
    if (!parsed.success) {
      setBookingError(
        parsed.error.issues[0]?.message ?? 'Please review all required fields.'
      );
      return;
    }

    if (!supabase || !user) {
      setBookingError('Database unavailable. Check Supabase configuration.');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from('consultation_requests').insert({
        user_id: user.id,
        full_name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        property_type: parsed.data.propertyType,
        location: parsed.data.location,
        area_sqft: parsed.data.area,
        budget_range: parsed.data.budget,
        services: parsed.data.services,
        preferred_start_date: parsed.data.startDate || null,
        requirements: parsed.data.designStyle || '',
        status: 'pending',
      });
      if (error) throw error;
      setSubmitted(true);
    } catch (err) {
      setBookingError(
        err instanceof Error
          ? err.message
          : 'Unable to save consultation request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDirectInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inqSubmitting) return;
    setInqError(null);
    setInqSuccess(null);

    const parsed = directInquirySchema.safeParse({
      name: form.name,
      phone: form.phone,
      email: form.email,
      subject: inqSubject,
      message: inqMessage,
    });
    if (!parsed.success) {
      setInqError(parsed.error.issues[0]?.message ?? 'Invalid inquiry fields.');
      return;
    }

    if (!supabase || !user) {
      setInqError('Database unavailable. Check Supabase configuration.');
      return;
    }

    setInqSubmitting(true);
    try {
      const { error } = await supabase.from('customer_inquiries').insert({
        user_id: user.id,
        full_name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        subject: parsed.data.subject,
        message: parsed.data.message,
        source: 'contact',
        status: 'new',
      });
      if (error) throw error;
      setInqSuccess(
        'Your inquiry has been saved. Our team will respond within 1 business day.'
      );
      setInqSubject('');
      setInqMessage('');
    } catch (err) {
      setInqError(
        err instanceof Error ? err.message : 'Unable to send inquiry.'
      );
    } finally {
      setInqSubmitting(false);
    }
  };

  const stepLabels = ['Details', 'Property', 'Budget', 'Services', 'Schedule'];

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#1C1A17] text-[#FAF8F4] py-14 lg:py-20 border-b border-[#2B2723]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B88B58] mb-2">
            Consultation &amp; Offices
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF8F4]">
            Contact Sahacarah Interior
          </h1>
          <p className="text-sm sm:text-base text-[#C4BCB2] mt-3 max-w-2xl">
            Request a site consultation across Kolkata, Howrah, and Hooghly, or
            visit our offices during business hours.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-12 grid lg:grid-cols-12 gap-10 items-start">
        {/* Left: 5-Step Consultation Wizard + Quick Inquiry */}
        <div className="lg:col-span-7 space-y-10">
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F2EDE4]">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1A17]">
                Book Free Consultation
              </h2>
              <span className="text-xs font-mono text-[#787067] tabular-nums">
                Step {step} of 5 · {stepLabels[step - 1]}
              </span>
            </div>

            {submitted ? (
              <div className="py-6 space-y-4">
                <div className="flex items-center gap-3 text-[#2B5A3A]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="font-display text-2xl font-semibold text-[#1C1A17]">
                    Consultation Request Saved
                  </h3>
                </div>
                <p className="text-sm text-[#5B534B] leading-relaxed">
                  Your project details have been saved in Supabase. You can view
                  your booking status anytime inside your Client Dashboard.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setStep(1);
                  }}
                  className="px-5 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <>
                {bookingError && (
                  <div
                    role="alert"
                    className="rounded-md border border-[#8F2D2D]/30 bg-[#FDF3F3] px-4 py-3 text-xs text-[#8F2D2D]"
                  >
                    {bookingError}
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          placeholder="+91 ..."
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-[#1C1A17] mb-2">
                        Property Type *
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {CONTACT_PROPERTY_TYPES.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() =>
                              setForm({ ...form, propertyType: type })
                            }
                            className={`px-3.5 py-2.5 rounded-md border text-xs font-medium text-left ${
                              form.propertyType === type
                                ? 'border-[#1C1A17] bg-[#1C1A17] text-[#FAF8F4]'
                                : 'border-[#E5DEC9] text-[#5B534B] hover:border-[#9A7448]'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                          Project Location *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.location}
                          onChange={(e) =>
                            setForm({ ...form, location: e.target.value })
                          }
                          placeholder="e.g. Howrah, Salt Lake, New Town"
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                          Approximate Area (sq. ft.) *
                        </label>
                        <input
                          type="number"
                          min={50}
                          max={50000}
                          required
                          value={form.area}
                          onChange={(e) =>
                            setForm({ ...form, area: e.target.value })
                          }
                          placeholder="e.g. 850"
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-3">
                    <label className="block text-xs font-medium text-[#1C1A17]">
                      Select Approximate Budget Range *
                    </label>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {CONTACT_BUDGET_RANGES.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setForm({ ...form, budget: b })}
                          className={`px-4 py-3 rounded-md border text-sm font-medium text-left ${
                            form.budget === b
                              ? 'border-[#1C1A17] bg-[#1C1A17] text-[#FAF8F4]'
                              : 'border-[#E5DEC9] text-[#5B534B] hover:border-[#9A7448]'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-3">
                    <label className="block text-xs font-medium text-[#1C1A17]">
                      Select Required Services ({form.services.length} selected) *
                    </label>
                    <div className="grid sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
                      {CONTACT_SERVICE_OPTIONS.map((svc) => {
                        const active = form.services.includes(svc);
                        return (
                          <button
                            key={svc}
                            type="button"
                            onClick={() => toggleService(svc)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-md border text-xs text-left ${
                              active
                                ? 'border-[#9A7448] bg-[#F2EDE4] text-[#1C1A17] font-medium'
                                : 'border-[#E5DEC9] text-[#5B534B]'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                active
                                  ? 'bg-[#9A7448] border-[#9A7448] text-white'
                                  : 'border-[#D8CFC0]'
                              }`}
                            >
                              {active && <Check className="w-3 h-3" />}
                            </span>
                            <span>{svc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                        Preferred Start Date
                      </label>
                      <input
                        type="date"
                        value={form.startDate}
                        onChange={(e) =>
                          setForm({ ...form, startDate: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                        Design Preferences / Notes
                      </label>
                      <textarea
                        rows={4}
                        value={form.designStyle}
                        onChange={(e) =>
                          setForm({ ...form, designStyle: e.target.value })
                        }
                        placeholder="Describe partitions, workstations, modular kitchen layout, flooring, or timeline..."
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448] resize-none"
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-[#F2EDE4]">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => s - 1)}
                      className="inline-flex items-center gap-1.5 text-sm text-[#5B534B] hover:text-[#1C1A17]"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 5 ? (
                    <button
                      type="button"
                      disabled={!canProceedStep()}
                      onClick={() => setStep((s) => s + 1)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723] disabled:opacity-40"
                    >
                      Next
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleConsultationSubmit}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#9A7448] text-[#FAF8F4] text-sm font-medium hover:bg-[#82603A] disabled:opacity-50"
                    >
                      {submitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      <span>
                        {submitting ? 'Submitting...' : 'Submit Request'}
                      </span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Direct Message / General Inquiry Form */}
          <form
            onSubmit={handleDirectInquiry}
            className="bg-white border border-[#E5DEC9] rounded-xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
              Send a Direct Inquiry
            </h2>
            {inqError && (
              <div className="rounded-md border border-[#8F2D2D]/30 bg-[#FDF3F3] px-3.5 py-2.5 text-xs text-[#8F2D2D]">
                {inqError}
              </div>
            )}
            {inqSuccess && (
              <div className="rounded-md border border-[#2B5A3A]/30 bg-[#F2F8F4] px-3.5 py-2.5 text-xs text-[#2B5A3A]">
                {inqSuccess}
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                Subject *
              </label>
              <input
                type="text"
                required
                value={inqSubject}
                onChange={(e) => setInqSubject(e.target.value)}
                placeholder="e.g. Site visit availability in Bally, Howrah"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                Message *
              </label>
              <textarea
                rows={3}
                required
                value={inqMessage}
                onChange={(e) => setInqMessage(e.target.value)}
                placeholder="Write your question or project brief..."
                className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448] resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={inqSubmitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723] disabled:opacity-50"
            >
              {inqSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{inqSubmitting ? 'Sending...' : 'Send Inquiry'}</span>
            </button>
          </form>
        </div>

        {/* Right: Verified Contact Channels, Offices & Map */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-[#F2EDE4] border border-[#E5DEC9] rounded-xl p-6 sm:p-7 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
              Direct Contact Details
            </h2>

            <div className="space-y-4 text-sm text-[#5B534B]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9A7448] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#1C1A17]">
                    {COMPANY_INFO.headOffice.label}
                  </p>
                  <p>{COMPANY_INFO.headOffice.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9A7448] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#1C1A17]">
                    {COMPANY_INFO.branchOffice.label}
                  </p>
                  <p>{COMPANY_INFO.branchOffice.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#9A7448] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#1C1A17]">Business Hours</p>
                  <p>{COMPANY_INFO.hours}</p>
                  <p className="text-xs text-[#787067] mt-0.5">
                    Service Areas: {COMPANY_INFO.serviceAreas.join(', ')}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2.5">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723]"
                >
                  <Phone className="w-4 h-4 text-[#B88B58]" />
                  Call {COMPANY_INFO.phoneDisplay}
                </a>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md border border-[#9A7448] text-[#1C1A17] text-sm font-medium hover:bg-white"
                >
                  <MessageCircle className="w-4 h-4 text-[#9A7448]" />
                  WhatsApp Consultation
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md border border-[#D8CFC0] bg-white text-[#1C1A17] text-xs font-medium hover:bg-[#FAF8F4] break-all"
                >
                  <Mail className="w-4 h-4 text-[#9A7448] shrink-0" />
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden">
            <div className="p-4 border-b border-[#F2EDE4] flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-[#1C1A17]">
                Branch Office Location
              </h3>
              <a
                href={COMPANY_INFO.branchOffice.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#9A7448] hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
            <iframe
              title="Sahacarah Interior Branch Office Map"
              src="https://www.google.com/maps?q=Sahacarah+Interior,+Anand+Nagar,+Bally,+Howrah,+West+Bengal+711227&output=embed"
              width="100%"
              height="260"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0 block"
            />
          </div>
        </aside>
      </div>
    </div>
  );
};
