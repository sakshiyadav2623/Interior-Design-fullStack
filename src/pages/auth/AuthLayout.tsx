import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { ResilientImage } from '@/src/components/ResilientImage';
import { useAuth } from '@/src/contexts/AuthContext';
import { COMPANY_INFO } from '@/src/data/sahacarahData';

export const AuthLayout: React.FC<{
  title: string;
  subtitle: string;
  children: React.ReactNode;
}> = ({ title, subtitle, children }) => {
  const { isConfigured, missingVars } = useAuth();

  return (
    <div className="min-h-screen bg-[#FAF8F4] grid lg:grid-cols-12 items-stretch">
      {/* Left Architectural Editorial Visual */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-[#1C1A17] overflow-hidden flex-col justify-between p-12 text-[#FAF8F4]">
        <ResilientImage
          src="/images/sahacarah/hero-interior.jpg"
          alt="Sahacarah Interior luxury residential interior design in Kolkata"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A17]/95 via-[#1C1A17]/50 to-[#1C1A17]/60" />

        <div className="relative z-10">
          <p className="font-display text-2xl font-semibold tracking-tight text-[#FAF8F4]">
            Sahacarah Interior
          </p>
          <p className="text-xs text-[#C8A67D] mt-1 tracking-wide">
            {COMPANY_INFO.legalName} · Kolkata &amp; Howrah
          </p>
        </div>

        <div className="relative z-10 max-w-lg space-y-5">
          <h2 className="font-display text-4xl xl:text-5xl font-semibold leading-tight text-[#FAF8F4] text-balance">
            Architectural precision for residential &amp; commercial spaces.
          </h2>
          <p className="text-sm text-[#E5DEC9]/85 leading-relaxed">
            Private client portal for modular kitchens, turnkey apartment
            interiors, office fit-outs, interactive cost calculation, and
            land-to-house construction across Kolkata, Howrah, and Hooghly.
          </p>
          <div className="pt-4 border-t border-white/15 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#E5DEC9]">
            <span>{COMPANY_INFO.googleRating}★ Google Rated ({COMPANY_INFO.googleReviewCount} Reviews)</span>
            <span>·</span>
            <span>Up to 10-Year Workmanship Warranty</span>
            <span>·</span>
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </div>
        </div>
      </div>

      {/* Right Authentication Form Panel */}
      <div className="lg:col-span-6 flex items-center justify-center px-5 sm:px-10 py-12">
        <div className="w-full max-w-md space-y-6">
          <div className="lg:hidden pb-4 border-b border-[#E5DEC9]">
            <p className="font-display text-2xl font-semibold text-[#1C1A17]">
              Sahacarah Interior
            </p>
            <p className="text-xs text-[#787067] mt-0.5">
              {COMPANY_INFO.legalName} · Private Client Portal
            </p>
          </div>

          {!isConfigured && (
            <div
              role="alert"
              className="rounded-lg border border-[#B88B58] bg-[#F2EDE4] p-4 text-xs text-[#1C1A17] space-y-2"
            >
              <div className="flex items-center gap-2 font-semibold text-[#8A5A23]">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Supabase Environment Variables Required</span>
              </div>
              <p className="text-[#5B534B] leading-relaxed">
                Authentication and database features require your Supabase
                project credentials in Google AI Studio Environment Variables:
              </p>
              <ul className="font-mono text-[11px] bg-white border border-[#E5DEC9] rounded p-2.5 space-y-1 text-[#1C1A17]">
                {(missingVars.length > 0
                  ? missingVars
                  : ['VITE_SUPABASE_URL', 'VITE_SUPABASE_PUBLISHABLE_KEY']
                ).map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1A17] text-balance">
              {title}
            </h1>
            <p className="text-sm text-[#5B534B] mt-2 leading-relaxed">
              {subtitle}
            </p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
};
