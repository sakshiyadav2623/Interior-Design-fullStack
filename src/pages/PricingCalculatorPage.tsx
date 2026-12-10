import React, { useEffect, useMemo, useState } from 'react';
import { Check, CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import { z } from 'zod';
import { useAuth } from '@/src/contexts/AuthContext';
import {
  CALCULATOR_BUSINESS_SPACES,
  CALCULATOR_COMMERCIAL_OPTIONS,
  CALCULATOR_PROPERTY_TYPES,
  CALCULATOR_QUALITY_TIERS,
  CALCULATOR_RESIDENTIAL_OPTIONS,
  type CalculatorCommercialOption,
  type CalculatorPropertyType,
  type CalculatorQualityTier,
  type CalculatorResidentialOption,
  formatINR,
} from '@/src/data/sahacarahData';
import { supabase } from '@/src/lib/supabase';

const consultationSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z
    .string()
    .trim()
    .min(8, 'Please enter a valid contact phone number.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  location: z.string().trim().min(2, 'Please enter your project locality.'),
  requirements: z.string().trim().max(2000).optional(),
});

export const PricingCalculatorPage: React.FC = () => {
  const { user, profile } = useAuth();

  const [propertyTypes, setPropertyTypes] = useState<CalculatorPropertyType[]>(
    CALCULATOR_PROPERTY_TYPES
  );
  const [tiers, setTiers] = useState<CalculatorQualityTier[]>(
    CALCULATOR_QUALITY_TIERS
  );
  const [resOptions, setResOptions] = useState<CalculatorResidentialOption[]>(
    CALCULATOR_RESIDENTIAL_OPTIONS
  );
  const [comOptions, setComOptions] = useState<CalculatorCommercialOption[]>(
    CALCULATOR_COMMERCIAL_OPTIONS
  );

  const [propertyIdx, setPropertyIdx] = useState(1); // Default: 2 BHK
  const [businessSpaceIdx, setBusinessSpaceIdx] = useState(0); // Office / Co-working
  const [areaSqFt, setAreaSqFt] = useState(800);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'kitchen',
    'master_bed',
    'living',
  ]);
  const [tierIdx, setTierIdx] = useState(0); // Essential

  // Consultation request form
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [requirements, setRequirements] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setFullName((prev) => prev || profile.full_name || '');
      setPhone((prev) => prev || profile.phone || '');
      setEmail((prev) => prev || profile.email || user?.email || '');
      setLocation((prev) => prev || profile.city || '');
    } else if (user?.email) {
      setEmail((prev) => prev || user.email || '');
    }
  }, [profile, user]);

  // Load live pricing configuration overrides from Supabase when present
  useEffect(() => {
    let active = true;
    const loadConfigs = async () => {
      if (!supabase) return;
      const [{ data: cfgData }, { data: optData }] = await Promise.all([
        supabase
          .from('pricing_configs')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true }),
        supabase
          .from('calculator_options')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true }),
      ]);

      if (!active) return;

      if (cfgData && cfgData.length > 0) {
        const props = cfgData
          .filter((c) => c.config_type === 'property_type')
          .map((c) => ({
            key: c.config_key,
            label: c.label,
            rooms: Number(c.value_json?.rooms ?? 1),
            basePrice: Number(c.value_json?.basePrice ?? 150000),
          }));
        if (props.length > 0) setPropertyTypes(props);

        const loadedTiers = cfgData
          .filter((c) => c.config_type === 'quality_tier')
          .map((c) => ({
            key: c.config_key,
            label: c.label,
            multiplier: Number(c.value_json?.multiplier ?? 1),
            desc: String(c.value_json?.desc ?? ''),
            commercialDesc: String(c.value_json?.commercialDesc ?? ''),
          }));
        if (loadedTiers.length > 0) setTiers(loadedTiers);
      }

      if (optData && optData.length > 0) {
        const loadedRes = optData
          .filter((o) => o.scope_type === 'residential')
          .map((o) => ({
            id: o.option_key,
            label: o.label,
            price: Number(o.price_or_rate ?? 0),
            tip: o.tip,
          }));
        if (loadedRes.length > 0) setResOptions(loadedRes);

        const loadedCom = optData
          .filter((o) => o.scope_type === 'commercial')
          .map((o) => ({
            id: o.option_key,
            label: o.label,
            rate: o.price_or_rate !== null ? Number(o.price_or_rate) : undefined,
            unit: o.unit || undefined,
            basis:
              o.basis && o.basis !== 'measured'
                ? (o.basis as 'partition' | 'glass' | 'seat' | 'area')
                : undefined,
            propertyTypes: Array.isArray(o.property_types)
              ? o.property_types
              : undefined,
            tip: o.tip,
          }));
        if (loadedCom.length > 0) setComOptions(loadedCom);
      }
    };
    loadConfigs();
    return () => {
      active = false;
    };
  }, []);

  const currentProperty = propertyTypes[propertyIdx] ?? propertyTypes[0];
  const isCommercial = currentProperty?.rooms === 0;
  const currentTier = tiers[tierIdx] ?? tiers[0];

  const visibleCommercialOptions = useMemo(
    () =>
      comOptions.filter(
        (opt) =>
          !opt.propertyTypes ||
          opt.propertyTypes.length === 0 ||
          opt.propertyTypes.includes(businessSpaceIdx)
      ),
    [comOptions, businessSpaceIdx]
  );

  const handlePropertySelect = (idx: number) => {
    setPropertyIdx(idx);
    const chosen = propertyTypes[idx];
    if (chosen?.rooms === 0) {
      setSelectedIds([]);
      setAreaSqFt((prev) => Math.max(100, prev));
    } else {
      setSelectedIds(['kitchen', 'master_bed', 'living']);
      setAreaSqFt((prev) => Math.max(300, Math.min(5000, prev)));
    }
  };

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      // Sahacarah rule: SPC Flooring and Carpet Tiles are mutually exclusive flooring picks
      const flooringIds = ['spc', 'carpet'];
      if (flooringIds.includes(id)) {
        return [...prev.filter((item) => !flooringIds.includes(item)), id];
      }
      return [...prev, id];
    });
  };

  // Exact verified Sahacarah.in itemized breakdown + estimate formula
  const calculation = useMemo(() => {
    const lineItems: { label: string; basisNote: string; amount: number | null }[] =
      [];
    const multiplier = currentTier?.multiplier ?? 1;

    if (isCommercial) {
      let rawSubtotal = 0;
      for (const id of selectedIds) {
        const opt = comOptions.find((o) => o.id === id);
        if (!opt) continue;
        if (!opt.rate || !opt.basis) {
          lineItems.push({
            label: opt.label,
            basisNote: 'Measured quote after site inspection',
            amount: null,
          });
          continue;
        }
        let qty = areaSqFt;
        let note = `${areaSqFt.toLocaleString('en-IN')} sq. ft. × ₹${opt.rate.toLocaleString('en-IN')}`;
        if (opt.basis === 'partition') {
          qty = areaSqFt * 0.15;
          note = `15% of ${areaSqFt} sq. ft. (${qty.toFixed(0)} sq. ft.) × ₹${opt.rate}`;
        } else if (opt.basis === 'glass') {
          qty = areaSqFt * 0.1;
          note = `10% of ${areaSqFt} sq. ft. (${qty.toFixed(0)} sq. ft.) × ₹${opt.rate}`;
        } else if (opt.basis === 'seat') {
          qty = Math.max(1, Math.ceil(areaSqFt / 75));
          note = `${qty} seats (1 per 75 sq. ft.) × ₹${opt.rate.toLocaleString('en-IN')}`;
        }
        const cost = opt.rate * qty * multiplier;
        rawSubtotal += opt.rate * qty;
        lineItems.push({
          label: opt.label,
          basisNote: note,
          amount: Math.round(cost),
        });
      }

      const estimatedTotal = Math.round((rawSubtotal * multiplier) / 1000) * 1000;
      const minEstimate = Math.round((estimatedTotal * 0.9) / 1000) * 1000;
      const maxEstimate = Math.round((estimatedTotal * 1.15) / 1000) * 1000;

      return {
        lineItems,
        basePrice: 0,
        areaFactor: 1,
        estimatedTotal,
        minEstimate,
        maxEstimate,
        hasUnpricedItems: lineItems.some((l) => l.amount === null),
      };
    }

    // Residential exact Sahacarah.in formula
    const basePrice = currentProperty?.basePrice ?? 300000;
    const areaFactor =
      areaSqFt > 1000 ? 1 + (areaSqFt - 1000) * 0.00015 : 1;

    lineItems.push({
      label: `${currentProperty.label} Base Turnkey Package`,
      basisNote: `${currentTier.label} (${multiplier}×) · Area factor ${areaFactor.toFixed(3)}×`,
      amount: Math.round(basePrice * multiplier * areaFactor),
    });

    let roomsTotal = 0;
    for (const id of selectedIds) {
      const room = resOptions.find((r) => r.id === id);
      if (!room) continue;
      roomsTotal += room.price;
      lineItems.push({
        label: room.label,
        basisNote: `${formatINR(room.price)} base × ${multiplier}× tier × ${areaFactor.toFixed(3)}× area`,
        amount: Math.round(room.price * multiplier * areaFactor),
      });
    }

    const rawTotal = (basePrice + roomsTotal) * multiplier * areaFactor;
    const estimatedTotal = Math.round(rawTotal / 1000) * 1000;
    const minEstimate = Math.round((estimatedTotal * 0.9) / 1000) * 1000;
    const maxEstimate = Math.round((estimatedTotal * 1.15) / 1000) * 1000;

    return {
      lineItems,
      basePrice,
      areaFactor,
      estimatedTotal,
      minEstimate,
      maxEstimate,
      hasUnpricedItems: false,
    };
  }, [
    isCommercial,
    selectedIds,
    comOptions,
    resOptions,
    areaSqFt,
    currentProperty,
    currentTier,
  ]);

  const handleSaveConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);
    setSubmitSuccess(null);

    const parsed = consultationSchema.safeParse({
      fullName,
      phone,
      email,
      location,
      requirements,
    });
    if (!parsed.success) {
      setSubmitError(parsed.error.issues[0]?.message ?? 'Invalid input.');
      return;
    }
    if (!supabase || !user) {
      setSubmitError('Database connection unavailable. Please verify Supabase setup.');
      return;
    }

    setSubmitting(true);
    try {
      const selectedLabels = selectedIds.map((id) => {
        const found = isCommercial
          ? comOptions.find((o) => o.id === id)
          : resOptions.find((o) => o.id === id);
        return found?.label ?? id;
      });

      const propertySummary = isCommercial
        ? `${currentProperty.label} (${CALCULATOR_BUSINESS_SPACES[businessSpaceIdx]?.label})`
        : currentProperty.label;

      const { error } = await supabase.from('consultation_requests').insert({
        user_id: user.id,
        full_name: parsed.data.fullName,
        phone: parsed.data.phone,
        email: parsed.data.email,
        property_type: propertySummary,
        location: parsed.data.location,
        area_sqft: areaSqFt,
        budget_range: `${formatINR(calculation.minEstimate)} – ${formatINR(calculation.maxEstimate)}`,
        services: selectedLabels,
        requirements:
          parsed.data.requirements ||
          `Quality Tier: ${currentTier.label}. Calculated via Sahacarah Cost Calculator.`,
        estimated_min: calculation.minEstimate,
        estimated_max: calculation.maxEstimate,
        calculator_snapshot: {
          propertyType: propertySummary,
          areaSqFt,
          qualityTier: currentTier.label,
          multiplier: currentTier.multiplier,
          selectedOptions: selectedLabels,
          lineItems: calculation.lineItems,
          estimatedTotal: calculation.estimatedTotal,
        },
        status: 'pending',
      });

      if (error) {
        throw error;
      }

      setSubmitSuccess(
        'Your estimate and consultation request have been saved to your account. You can track its status in your Client Dashboard.'
      );
      setRequirements('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not save your consultation request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#1C1A17] text-[#FAF8F4] py-14 lg:py-20 border-b border-[#2B2723]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B88B58] mb-2">
            Transparent Budget Estimator
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF8F4]">
            Sahacarah Interior Cost Calculator
          </h1>
          <p className="text-sm sm:text-base text-[#C4BCB2] mt-3 max-w-2xl">
            Configure your property type, carpet/floor area, room or commercial
            fit-out scope, and quality tier using Sahacarah&apos;s verified
            starting rates and pricing formula.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-12 grid lg:grid-cols-12 gap-10 items-start">
        {/* Left Configuration Column */}
        <div className="lg:col-span-7 space-y-10">
          {/* Step 1: Property Type */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
              01. Select Property Type
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {propertyTypes.map((prop, idx) => (
                <button
                  key={prop.key}
                  type="button"
                  onClick={() => handlePropertySelect(idx)}
                  className={`p-4 rounded-lg border text-left transition-colors ${
                    propertyIdx === idx
                      ? 'border-[#1C1A17] bg-[#1C1A17] text-[#FAF8F4]'
                      : 'border-[#E5DEC9] bg-white text-[#1C1A17] hover:border-[#9A7448]'
                  }`}
                >
                  <p className="text-sm font-semibold">{prop.label}</p>
                  <p
                    className={`text-xs mt-1 tabular-nums ${
                      propertyIdx === idx ? 'text-[#C8A67D]' : 'text-[#787067]'
                    }`}
                  >
                    {prop.rooms === 0
                      ? 'Itemized rate card'
                      : `Base ${formatINR(prop.basePrice)}`}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* Optional Step 2 for Commercial: Business Space */}
          {isCommercial && (
            <section className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                02. Choose Your Business Space
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {CALCULATOR_BUSINESS_SPACES.map((space) => (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => {
                      setBusinessSpaceIdx(space.id);
                      setSelectedIds([]);
                    }}
                    className={`p-4 rounded-lg border text-left text-sm font-medium transition-colors ${
                      businessSpaceIdx === space.id
                        ? 'border-[#1C1A17] bg-[#F2EDE4] text-[#1C1A17]'
                        : 'border-[#E5DEC9] bg-white text-[#5B534B] hover:border-[#9A7448]'
                    }`}
                  >
                    {space.label}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Area Slider */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                {isCommercial ? '03. Project Floor Area' : '02. Carpet Area'}
              </h2>
              <span className="font-mono text-lg font-medium text-[#1C1A17] tabular-nums">
                {areaSqFt.toLocaleString('en-IN')} sq. ft.
              </span>
            </div>
            <input
              type="range"
              aria-label="Approximate area in square feet"
              min={isCommercial ? 100 : 300}
              max={isCommercial ? 20000 : 5000}
              step={50}
              value={areaSqFt}
              onChange={(e) => setAreaSqFt(Number(e.target.value))}
              className="w-full accent-[#9A7448] cursor-pointer"
            />
            <div className="flex justify-between text-xs text-[#787067] font-mono tabular-nums">
              <span>{isCommercial ? '100 sq. ft.' : '300 sq. ft.'}</span>
              <span>{isCommercial ? '20,000 sq. ft.' : '5,000 sq. ft.'}</span>
            </div>
          </section>

          {/* Rooms / Fit-out Scopes */}
          <section className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
                {isCommercial
                  ? '04. Select Commercial Fit-out Scope'
                  : '03. Choose Rooms & Scopes'}
              </h2>
              {isCommercial && (
                <p className="text-xs text-[#5B534B] mt-1">
                  Published starting rates apply where listed; custom items are
                  quoted after site measurement.
                </p>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {(isCommercial ? visibleCommercialOptions : resOptions).map(
                (item) => {
                  const active = selectedIds.includes(item.id);
                  const isCommercialItem = 'rate' in item || !('price' in item);
                  const rateLabel = isCommercialItem
                    ? (item as CalculatorCommercialOption).rate
                      ? `From ${formatINR((item as CalculatorCommercialOption).rate!)} / ${(item as CalculatorCommercialOption).unit}`
                      : 'Measured quote'
                    : `From ${formatINR((item as CalculatorResidentialOption).price)}`;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleSelection(item.id)}
                      aria-pressed={active}
                      className={`p-4 rounded-lg border text-left transition-colors relative ${
                        active
                          ? 'border-[#9A7448] bg-[#F2EDE4] text-[#1C1A17]'
                          : 'border-[#E5DEC9] bg-white text-[#1C1A17] hover:border-[#C8A67D]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold">{item.label}</p>
                        {active && (
                          <Check className="w-4 h-4 text-[#9A7448] shrink-0" />
                        )}
                      </div>
                      <p className="text-xs font-mono text-[#5B534B] mt-1 tabular-nums">
                        {rateLabel}
                      </p>
                      <p className="text-[11px] text-[#787067] mt-2 leading-relaxed flex items-start gap-1">
                        <Info className="w-3 h-3 shrink-0 mt-0.5 text-[#9A7448]" />
                        <span>{item.tip}</span>
                      </p>
                    </button>
                  );
                }
              )}
            </div>
          </section>

          {/* Quality Tier */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
              {isCommercial ? '05. Choose Quality Tier' : '04. Choose Quality Tier'}
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {tiers.map((tier, idx) => (
                <button
                  key={tier.key}
                  type="button"
                  onClick={() => setTierIdx(idx)}
                  className={`p-4 rounded-lg border text-left transition-colors ${
                    tierIdx === idx
                      ? 'border-[#1C1A17] bg-[#1C1A17] text-[#FAF8F4]'
                      : 'border-[#E5DEC9] bg-white text-[#1C1A17] hover:border-[#9A7448]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{tier.label}</p>
                    <span
                      className={`text-xs font-mono ${
                        tierIdx === idx ? 'text-[#B88B58]' : 'text-[#787067]'
                      }`}
                    >
                      {tier.multiplier}×
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1.5 ${
                      tierIdx === idx ? 'text-[#C4BCB2]' : 'text-[#5B534B]'
                    }`}
                  >
                    {isCommercial ? tier.commercialDesc : tier.desc}
                  </p>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sticky Itemized Breakdown & Consultation Booking */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="bg-[#1C1A17] text-[#FAF8F4] rounded-xl p-6 sm:p-7 space-y-5">
            <div>
              <p className="text-xs text-[#C8A67D] uppercase tracking-wider">
                {isCommercial
                  ? 'Estimated Commercial Fit-out Range'
                  : 'Estimated Project Budget Range'}
              </p>
              <p className="font-display text-3xl sm:text-4xl font-semibold mt-1 tabular-nums">
                {isCommercial && selectedIds.length === 0
                  ? 'Select fit-out items'
                  : `${formatINR(calculation.minEstimate)} – ${formatINR(calculation.maxEstimate)}`}
              </p>
              {calculation.estimatedTotal > 0 && (
                <p className="text-xs font-mono text-[#C4BCB2] mt-1 tabular-nums">
                  Midpoint estimate: {formatINR(calculation.estimatedTotal)} ·
                  GST (18%) extra
                </p>
              )}
            </div>

            {/* Itemized Breakdown */}
            <div className="pt-4 border-t border-white/15 space-y-2.5">
              <p className="text-xs font-medium text-[#E5DEC9]">
                Itemized Cost Breakdown
              </p>
              {calculation.lineItems.length === 0 ? (
                <p className="text-xs text-[#9A9186]">
                  Select one or more items on the left to compute an itemized
                  estimate.
                </p>
              ) : (
                <ul className="space-y-2.5 text-xs">
                  {calculation.lineItems.map((line, i) => (
                    <li
                      key={`${line.label}-${i}`}
                      className="flex items-start justify-between gap-4 pb-2 border-b border-white/10 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <p className="text-[#FAF8F4] font-medium">
                          {line.label}
                        </p>
                        <p className="text-[11px] text-[#9A9186]">
                          {line.basisNote}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums text-[#B88B58] shrink-0">
                        {line.amount !== null
                          ? formatINR(line.amount)
                          : 'Measured quote'}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <p className="text-[11px] text-[#9A9186] leading-relaxed">
              *Indicative estimates follow sahacarah.in base rates and tier
              multipliers. Final binding quotation is issued only after on-site
              inspection across Kolkata, Howrah, or Hooghly.
            </p>
          </div>

          {/* Save Calculation & Request Consultation */}
          <form
            onSubmit={handleSaveConsultation}
            className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4"
          >
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#1C1A17]">
                Book Consultation with This Estimate
              </h3>
              <p className="text-xs text-[#5B534B] mt-1">
                Saves your itemized estimate directly to your account for our
                design team to review.
              </p>
            </div>

            {submitError && (
              <div
                role="alert"
                className="rounded-md border border-[#8F2D2D]/30 bg-[#FDF3F3] px-3.5 py-2.5 text-xs text-[#8F2D2D]"
              >
                {submitError}
              </div>
            )}

            {submitSuccess && (
              <div className="rounded-md border border-[#2B5A3A]/30 bg-[#F2F8F4] px-3.5 py-2.5 text-xs text-[#2B5A3A] flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{submitSuccess}</span>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 ..."
                  className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                  Project Locality *
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Salt Lake, Howrah"
                  className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1C1A17] mb-1">
                Notes or Timeline Preferences
              </label>
              <textarea
                rows={2}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="Any specific finishes, handover date, or floor plan details..."
                className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#9A7448] text-[#FAF8F4] text-sm font-medium hover:bg-[#82603A] transition-colors disabled:opacity-50"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>
                {submitting
                  ? 'Saving Consultation Request...'
                  : 'Save Estimate & Request Consultation'}
              </span>
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
};
