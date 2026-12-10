import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  Calculator,
  Check,
  Home,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { ResilientImage } from '@/src/components/ResilientImage';
import {
  COMPANY_INFO,
  HOW_IT_WORKS_STEPS,
  VERIFIED_PARTNER_CATEGORIES,
  VERIFIED_PROJECTS,
  VERIFIED_SERVICES,
  VERIFIED_TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
} from '@/src/data/sahacarahData';

export const HomePage: React.FC = () => {
  const marqueeServices = VERIFIED_SERVICES.slice(0, 6);
  const featuredProjects = VERIFIED_PROJECTS.slice(0, 3);

  return (
    <div>
      {/* 1. Architectural Split Hero Section */}
      <section className="bg-[#FAF8F4] border-b border-[#E5DEC9]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 flex flex-col justify-between py-2"
            >
              <div className="space-y-6">
                <p className="text-xs font-medium tracking-[0.16em] text-[#9A7448]">
                  Kolkata · Howrah · Hooghly
                </p>
                <h1 className="font-display text-4xl sm:text-5xl xl:text-[58px] font-semibold leading-[1.08] tracking-tight text-[#1C1A17] text-balance">
                  End-to-end interiors and construction shaped with quiet clarity.
                </h1>
                <p className="text-base text-[#5B534B] leading-relaxed max-w-xl">
                  Sahacarah Interior ({COMPANY_INFO.legalName}, previously{' '}
                  {COMPANY_INFO.formerName}) delivers modular kitchens,
                  residential apartments, commercial workspaces, and complete
                  land-to-house construction under transparent quotations.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    to="/pricing"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723] transition-colors whitespace-nowrap"
                  >
                    <Calculator className="w-4 h-4 text-[#B88B58]" />
                    Estimate Project Cost
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-[#D8CFC0] text-[#1C1A17] text-sm font-medium hover:bg-[#F2EDE4] transition-colors whitespace-nowrap"
                  >
                    Book Free Consultation
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#E5DEC9] grid grid-cols-3 gap-4">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1A17] tabular-nums">
                    {COMPANY_INFO.googleRating}★
                  </p>
                  <p className="text-xs text-[#5B534B] mt-0.5">
                    {COMPANY_INFO.googleReviewCount} Google Reviews
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1A17] tabular-nums">
                    45 Days*
                  </p>
                  <p className="text-xs text-[#5B534B] mt-0.5">
                    Target Fit-out Delivery
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1A17] tabular-nums">
                    10 Years
                  </p>
                  <p className="text-xs text-[#5B534B] mt-0.5">
                    Workmanship Warranty
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 relative rounded-xl overflow-hidden border border-[#E5DEC9] min-h-[340px] lg:min-h-[520px]"
            >
              <ResilientImage
                src="/images/sahacarah/hero-interior.jpg"
                alt="Sahacarah Interior residential interior architecture in Kolkata"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1A17]/85 via-[#1C1A17]/35 to-transparent p-6 text-[#FAF8F4]">
                <p className="text-xs text-[#C8A67D] tracking-wide">
                  Dalhousie Square, Kolkata · Bally, Howrah
                </p>
                <p className="font-display text-xl font-medium mt-1">
                  Residential Turnkey · Commercial Fit-outs · Land-to-House Construction
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Three Verticals & Core Services */}
      <section className="py-16 lg:py-24 bg-[#FAF8F4]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#9A7448] mb-2">
                Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1A17] text-balance">
                End-to-End Interior &amp; Construction Solutions
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1A17] hover:text-[#9A7448] transition-colors whitespace-nowrap"
            >
              Explore All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Two Core Vertical Banners */}
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <div className="bg-[#F2EDE4] border border-[#E5DEC9] rounded-xl p-7 flex items-start gap-5">
              <div className="w-11 h-11 rounded-lg bg-[#1C1A17] text-[#B88B58] flex items-center justify-center shrink-0">
                <Home className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#1C1A17]">
                  Residential Interiors
                </h3>
                <p className="text-sm text-[#5B534B] mt-1.5 leading-relaxed">
                  Apartments, flats, and independent houses — from 1BHK turnkey
                  makeovers to custom modular kitchens, wardrobes, false ceilings,
                  and complete villas.
                </p>
              </div>
            </div>

            <div className="bg-[#F2EDE4] border border-[#E5DEC9] rounded-xl p-7 flex items-start gap-5">
              <div className="w-11 h-11 rounded-lg bg-[#1C1A17] text-[#B88B58] flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#1C1A17]">
                  Commercial Spaces &amp; Civil Construction
                </h3>
                <p className="text-sm text-[#5B534B] mt-1.5 leading-relaxed">
                  Corporate offices, showrooms, retail stores, clinics, cafés,
                  drywall &amp; glass partitions, SPC flooring, and full
                  land-to-house civil construction.
                </p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {marqueeServices.map((svc, idx) => (
              <Link
                key={svc.id}
                to="/services"
                className="group bg-white border border-[#E5DEC9] rounded-xl overflow-hidden hover:border-[#9A7448] transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#2B2723]">
                  <ResilientImage
                    src={svc.image_url}
                    alt={`${svc.title} by Sahacarah Interior`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#787067] font-mono tabular-nums">
                      {String(idx + 1).padStart(2, '0')} · {svc.category}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#1C1A17] mt-1">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[#5B534B] mt-2 leading-relaxed">
                      {svc.summary}
                    </p>
                  </div>
                  {svc.starting_price && (
                    <p className="mt-4 pt-3 border-t border-[#F2EDE4] text-xs text-[#5B534B] tabular-nums">
                      Starting ₹{svc.starting_price.toLocaleString('en-IN')}{' '}
                      <span className="text-[#787067]">{svc.unit}</span>
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Completed Projects */}
      <section className="py-16 lg:py-24 bg-[#F2EDE4] border-y border-[#E5DEC9]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#9A7448] mb-2">
                Portfolio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1A17] text-balance">
                Completed Transformations Across Kolkata
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1A17] hover:text-[#9A7448] transition-colors whitespace-nowrap"
            >
              View Before &amp; After Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/gallery/${project.slug}`}
                className="group bg-[#FAF8F4] border border-[#E5DEC9] rounded-xl overflow-hidden hover:border-[#9A7448] transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#2B2723]">
                  <ResilientImage
                    src={project.after_image_url}
                    alt={`${project.title} in ${project.location}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs text-[#787067]">
                    {project.category} · {project.location}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#1C1A17] mt-1">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-[#5B534B] mt-3 tabular-nums">
                    {project.area} · {project.duration}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Sahacarah & Design/Construction Process */}
      <section className="py-16 lg:py-24 bg-[#1C1A17] text-[#FAF8F4]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 space-y-20">
          <div>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.14em] text-[#B88B58] mb-2">
                Commitments
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F4] text-balance">
                Why Homeowners &amp; Businesses Choose Sahacarah
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="border border-white/15 bg-[#2B2723]/70 rounded-xl p-6 space-y-2.5"
                >
                  <ShieldCheck className="w-5 h-5 text-[#B88B58]" />
                  <h3 className="font-display text-2xl font-semibold text-[#FAF8F4]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#C4BCB2] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-12 border-t border-white/10">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.14em] text-[#B88B58] mb-2">
                Process &amp; Milestones
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F4] text-balance">
                How It Works
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HOW_IT_WORKS_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="border border-white/10 rounded-xl p-6 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#B88B58]">
                    <span>Step {s.step}</span>
                    {s.payment && <span>{s.payment}</span>}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#FAF8F4]">
                    {s.title}
                  </h3>
                  <p className="text-sm text-[#C4BCB2] leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Verified Partner Brands & Verified Client Reviews */}
      <section className="py-16 lg:py-24 bg-[#FAF8F4]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 space-y-20">
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#9A7448] mb-2">
                  Client Reviews
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1A17] text-balance">
                  Rated {COMPANY_INFO.googleRating}★ Across{' '}
                  {COMPANY_INFO.googleReviewCount} Google Reviews
                </h2>
                <p className="text-sm text-[#5B534B] mt-1">
                  Verified client feedback published on sahacarah.in &amp;{' '}
                  {COMPANY_INFO.justDialReviewCount} JustDial reviews.
                </p>
              </div>
              <a
                href={COMPANY_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#9A7448] hover:underline whitespace-nowrap"
              >
                View Google Reviews →
              </a>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {VERIFIED_TESTIMONIALS.map((review) => (
                <article
                  key={review.name}
                  className="bg-white border border-[#E5DEC9] rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 mb-3 text-[#9A7448]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#9A7448] text-[#9A7448]"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-[#1C1A17] leading-relaxed">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#F2EDE4]">
                    <p className="text-sm font-semibold text-[#1C1A17]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#787067] mt-0.5">
                      {review.location} · {review.project}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="pt-12 border-t border-[#E5DEC9]">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9A7448] mb-2">
              Material Partners
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#1C1A17] mb-8">
              Trusted Hardware, Laminate &amp; Appliance Partners
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {VERIFIED_PARTNER_CATEGORIES.map((group) => (
                <div
                  key={group.category}
                  className="bg-white border border-[#E5DEC9] rounded-xl p-5"
                >
                  <h3 className="font-display text-xl font-semibold text-[#1C1A17] mb-3">
                    {group.category}
                  </h3>
                  <p className="text-sm text-[#5B534B] leading-relaxed">
                    {group.brands.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Consultation & Direct Contact CTA */}
      <section className="py-16 lg:py-20 bg-[#F2EDE4] border-t border-[#E5DEC9]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1A17] text-balance">
              Ready to plan your home or commercial space?
            </h2>
            <p className="text-sm text-[#5B534B] leading-relaxed">
              Schedule a free site visit across Kolkata, Howrah, and Hooghly.
              Open {COMPANY_INFO.hours}.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#5B534B] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#9A7448]" />
                Free initial consultation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#9A7448]" />
                Itemized transparent quotation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#9A7448]" />
                1 to 10-year workmanship warranty
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723] transition-colors"
            >
              Request Free Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-[#1C1A17] text-[#1C1A17] text-sm font-medium hover:bg-[#1C1A17] hover:text-[#FAF8F4] transition-colors"
            >
              <Phone className="w-4 h-4" />
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
