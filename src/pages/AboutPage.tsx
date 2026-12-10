import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Eye, Target, Users } from 'lucide-react';
import { ResilientImage } from '@/src/components/ResilientImage';
import {
  COMPANY_INFO,
  VERIFIED_PARTNER_CATEGORIES,
} from '@/src/data/sahacarahData';

const VALUES = [
  {
    icon: Award,
    title: 'Quality First',
    desc: 'We use verified materials from India’s leading hardware and laminate partners alongside skilled craftsmen on every project.',
  },
  {
    icon: Users,
    title: 'Customer Centric',
    desc: 'Your vision drives the layout. We listen, build 3D models for alignment, and deliver to agreed specifications.',
  },
  {
    icon: CheckCircle2,
    title: 'Transparent Pricing',
    desc: 'Clear itemized quotations with no hidden costs before execution begins.',
  },
  {
    icon: Target,
    title: 'On-Time Delivery',
    desc: 'Structured milestone schedules and regular quality inspections ensure timely handover.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#1C1A17] text-[#FAF8F4] py-14 lg:py-20 border-b border-[#2B2723]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B88B58] mb-2">
            Our Company
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF8F4]">
            About {COMPANY_INFO.brandName}
          </h1>
          <p className="text-sm sm:text-base text-[#C4BCB2] mt-3 max-w-2xl">
            Operated by {COMPANY_INFO.legalName} — previously known as{' '}
            {COMPANY_INFO.formerName}.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-8 py-14 lg:py-20 space-y-20">
        {/* Story Split */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#E5DEC9] bg-[#2B2723] aspect-[16/10]">
            <ResilientImage
              src="/images/sahacarah/hero-interior.jpg"
              alt="Sahacarah Interior residential interior design in Kolkata"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1A17]">
              Our Story &amp; Mission
            </h2>
            <p className="text-sm sm:text-base text-[#5B534B] leading-relaxed">
              {COMPANY_INFO.legalName}, headquartered in Kolkata, began with a
              clear mission — to make end-to-end interior design and civil
              construction accessible, transparent, and hassle-free for
              homeowners and businesses. Previously known as{' '}
              <strong>{COMPANY_INFO.formerName}</strong>, we have grown into a{' '}
              {COMPANY_INFO.googleRating}★ Google-rated firm across{' '}
              {COMPANY_INFO.googleReviewCount} client reviews.
            </p>
            <p className="text-sm sm:text-base text-[#5B534B] leading-relaxed">
              Operating from two offices across Dalhousie Square (Kolkata) and
              Bally (Howrah), we deliver across three core verticals:{' '}
              <strong className="text-[#1C1A17]">Residential Interiors</strong>{' '}
              (apartments, flats, villas),{' '}
              <strong className="text-[#1C1A17]">Commercial Spaces</strong>{' '}
              (offices, showrooms, clinics, restaurants), and{' '}
              <strong className="text-[#1C1A17]">Complete Construction</strong>{' '}
              (land to finished house including civil, plumbing, electrical, and
              interiors).
            </p>

            <div className="pt-3 flex items-center gap-2.5 text-sm font-semibold text-[#1C1A17]">
              <Eye className="w-5 h-5 text-[#9A7448]" />
              <span>Vision: Trusted Partners in Growth</span>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="px-5 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723]"
              >
                Explore Services
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-md border border-[#D8CFC0] text-[#1C1A17] text-sm font-medium hover:bg-[#F2EDE4]"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="pt-8 border-t border-[#E5DEC9]">
          <h2 className="font-display text-3xl font-semibold text-[#1C1A17] mb-8">
            Our Core Values
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F2EDE4] text-[#9A7448] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#1C1A17]">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#5B534B] leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Offices & Credentials */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#F2EDE4] border border-[#E5DEC9] rounded-xl p-6 space-y-2">
            <p className="text-xs font-medium text-[#9A7448]">
              {COMPANY_INFO.headOffice.label}
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#1C1A17]">
              {COMPANY_INFO.legalName}
            </h3>
            <p className="text-sm text-[#5B534B]">
              {COMPANY_INFO.headOffice.address}
            </p>
            <p className="text-xs font-mono text-[#787067] pt-2">
              GSTIN: {COMPANY_INFO.gstin}
            </p>
          </div>

          <div className="bg-[#F2EDE4] border border-[#E5DEC9] rounded-xl p-6 space-y-2">
            <p className="text-xs font-medium text-[#9A7448]">
              {COMPANY_INFO.branchOffice.label}
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#1C1A17]">
              Sahacarah Interior Studio
            </h3>
            <p className="text-sm text-[#5B534B]">
              {COMPANY_INFO.branchOffice.address}
            </p>
            <p className="text-xs text-[#787067] pt-2">
              {COMPANY_INFO.hours} · {COMPANY_INFO.phoneDisplay}
            </p>
          </div>
        </div>

        {/* Trusted Brand Partners */}
        <div className="pt-8 border-t border-[#E5DEC9]">
          <h2 className="font-display text-3xl font-semibold text-[#1C1A17] mb-3">
            Trusted Material &amp; Hardware Partners
          </h2>
          <p className="text-sm text-[#5B534B] mb-8 max-w-2xl">
            We partner with verified manufacturers across hardware, laminates,
            kitchen appliances, sanitaryware, paints, and adhesives.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VERIFIED_PARTNER_CATEGORIES.map((group) => (
              <div
                key={group.category}
                className="bg-white border border-[#E5DEC9] rounded-xl p-5"
              >
                <h3 className="font-display text-xl font-semibold text-[#1C1A17] mb-2">
                  {group.category}
                </h3>
                <p className="text-sm text-[#5B534B] leading-relaxed">
                  {group.brands.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
