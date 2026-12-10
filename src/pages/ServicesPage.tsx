import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { ResilientImage } from '@/src/components/ResilientImage';
import {
  COMPANY_INFO,
  type ServiceItem,
  VERIFIED_SERVICES,
} from '@/src/data/sahacarahData';
import { supabase } from '@/src/lib/supabase';

export const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>(VERIFIED_SERVICES);
  const [activeCategory, setActiveCategory] = useState<
    'all' | 'residential' | 'commercial' | 'construction'
  >('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  useEffect(() => {
    let active = true;
    const loadFromDb = async () => {
      if (!supabase) return;
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });
      if (!active || error || !data || data.length === 0) return;
      setServices(
        data.map((row) => ({
          id: row.id,
          slug: row.slug,
          category: row.category,
          title: row.title,
          summary: row.summary,
          image_url: row.image_url || '/images/sahacarah/hero-interior.jpg',
          details: Array.isArray(row.details) ? row.details : [],
          process_steps: Array.isArray(row.process_steps)
            ? row.process_steps
            : [],
          starting_price:
            row.starting_price !== null ? Number(row.starting_price) : null,
          unit: row.unit || '',
        }))
      );
    };
    loadFromDb();
    return () => {
      active = false;
    };
  }, []);

  const filtered =
    activeCategory === 'all'
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#1C1A17] text-[#FAF8F4] py-14 lg:py-20 border-b border-[#2B2723]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B88B58] mb-2">
            Service Scopes
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF8F4] text-balance max-w-3xl">
            Residential Interiors, Commercial Fit-outs &amp; Complete Construction
          </h1>
          <p className="text-sm sm:text-base text-[#C4BCB2] mt-4 max-w-2xl leading-relaxed">
            Every scope is executed across Kolkata, Howrah, and Hooghly with
            verified partner hardware, formal quotations, and structured stage
            inspections.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="max-w-[1320px] mx-auto px-5 md:px-8 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E5DEC9]">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', 'All Services'],
                ['residential', 'Residential Interiors'],
                ['commercial', 'Commercial Interiors'],
                ['construction', 'Land-to-House Construction'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveCategory(key)}
                className={`px-4 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  activeCategory === key
                    ? 'bg-[#1C1A17] text-[#FAF8F4]'
                    : 'bg-[#F2EDE4] text-[#5B534B] hover:text-[#1C1A17]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <Link
            to="/pricing"
            className="text-sm font-medium text-[#9A7448] hover:underline whitespace-nowrap"
          >
            Open Cost Calculator →
          </Link>
        </div>

        {/* Service Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 pt-8">
          {filtered.map((svc) => (
            <article
              key={svc.id}
              className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-[#2B2723] overflow-hidden">
                  <ResilientImage
                    src={svc.image_url}
                    alt={svc.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#787067]">
                    <span className="capitalize">{svc.category}</span>
                    {svc.starting_price ? (
                      <span className="font-mono tabular-nums text-[#1C1A17] font-medium">
                        From ₹{svc.starting_price.toLocaleString('en-IN')}{' '}
                        {svc.unit}
                      </span>
                    ) : (
                      <span>{svc.unit || 'Measured quote'}</span>
                    )}
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                    {svc.title}
                  </h2>
                  <p className="text-sm text-[#5B534B] leading-relaxed">
                    {svc.summary}
                  </p>
                  <ul className="pt-2 space-y-1.5 text-xs text-[#5B534B]">
                    {svc.details.slice(0, 3).map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#9A7448] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(svc)}
                  className="flex-1 py-2.5 px-4 rounded-md border border-[#D8CFC0] text-xs font-medium text-[#1C1A17] hover:bg-[#F2EDE4] transition-colors"
                >
                  View Full Scope
                </button>
                <Link
                  to="/contact"
                  className="flex-1 text-center py-2.5 px-4 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-xs font-medium hover:bg-[#2B2723] transition-colors"
                >
                  Request Quote
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Detailed Service Drawer / Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedService.title}
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F4] border border-[#E5DEC9] rounded-xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
          >
            <div className="aspect-[16/9] bg-[#2B2723] relative overflow-hidden">
              <ResilientImage
                src={selectedService.image_url}
                alt={selectedService.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#1C1A17]/90 text-[#FAF8F4] flex items-center justify-center hover:bg-[#1C1A17]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs text-[#9A7448] capitalize">
                  {selectedService.category}
                  {selectedService.starting_price
                    ? ` · Starting ₹${selectedService.starting_price.toLocaleString('en-IN')} ${selectedService.unit}`
                    : ''}
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#1C1A17] mt-1">
                  {selectedService.title}
                </h2>
                <p className="text-sm text-[#5B534B] mt-2 leading-relaxed">
                  {selectedService.summary}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wider text-[#1C1A17] uppercase mb-3">
                  What Is Included
                </h3>
                <ul className="space-y-2 text-sm text-[#5B534B]">
                  {selectedService.details.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#9A7448] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedService.process_steps.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-[#1C1A17] uppercase mb-3">
                    Execution Workflow
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {selectedService.process_steps.map((step, i) => (
                      <div
                        key={step}
                        className="bg-white border border-[#E5DEC9] rounded-md px-3.5 py-2.5 text-xs text-[#1C1A17]"
                      >
                        <span className="font-mono text-[#9A7448] mr-2">
                          0{i + 1}.
                        </span>
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723]"
                >
                  Schedule Site Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/917003853453?text=${encodeURIComponent(
                    `Hi, I'm interested in ${selectedService.title} from Sahacarah Interior.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-3 px-5 rounded-md border border-[#D8CFC0] text-sm font-medium text-[#1C1A17] hover:bg-[#F2EDE4]"
                >
                  WhatsApp ({COMPANY_INFO.phoneDisplay})
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
