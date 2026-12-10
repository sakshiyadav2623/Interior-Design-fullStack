import React from 'react';
import { Link } from 'react-router-dom';
import { Printer } from 'lucide-react';
import { COMPANY_INFO } from '@/src/data/sahacarahData';

export type PolicySlug =
  | 'terms'
  | 'privacy'
  | 'refund'
  | 'cancellation'
  | 'shipping';

const POLICY_NAV: { slug: PolicySlug; label: string; to: string }[] = [
  { slug: 'terms', label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { slug: 'privacy', label: 'Privacy Policy', to: '/privacy-policy' },
  { slug: 'refund', label: 'Refund Policy', to: '/refund-policy' },
  {
    slug: 'cancellation',
    label: 'Cancellation Policy',
    to: '/cancellation-policy',
  },
  {
    slug: 'shipping',
    label: 'Shipping & Delivery',
    to: '/shipping-and-delivery',
  },
];

const POLICY_TITLES: Record<PolicySlug, string> = {
  terms: 'Terms & Conditions',
  privacy: 'Privacy Policy',
  refund: 'Refund Policy',
  cancellation: 'Cancellation Policy',
  shipping: 'Shipping & Delivery Policy',
};

export const LegalPolicyPage: React.FC<{ policy: PolicySlug }> = ({
  policy,
}) => {
  return (
    <div className="bg-[#FAF8F4] min-h-screen py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden grid md:grid-cols-12">
          <aside className="md:col-span-4 lg:col-span-3 bg-[#F2EDE4]/60 border-b md:border-b-0 md:border-r border-[#E5DEC9] p-6 space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#787067] mb-3">
                Legal Center
              </p>
              <nav className="space-y-1">
                {POLICY_NAV.map((item) => (
                  <Link
                    key={item.slug}
                    to={item.to}
                    className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                      item.slug === policy
                        ? 'bg-[#1C1A17] text-[#FAF8F4] font-medium'
                        : 'text-[#5B534B] hover:bg-[#F2EDE4] hover:text-[#1C1A17]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="pt-4 border-t border-[#E5DEC9] text-xs text-[#787067]">
              <p>Published Policy</p>
              <p className="font-medium text-[#1C1A17] mt-0.5">November 2026</p>
            </div>
          </aside>

          <div className="md:col-span-8 lg:col-span-9 p-7 sm:p-10 lg:p-12 space-y-8">
            <header className="pb-6 border-b border-[#E5DEC9] flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#9A7448]">
                  Compliance Documentation
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1A17] mt-1">
                  {POLICY_TITLES[policy]}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#D8CFC0] text-xs font-medium text-[#1C1A17] hover:bg-[#F2EDE4]"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / Save PDF
              </button>
            </header>

            <article className="space-y-5 text-sm text-[#3F3A35] leading-relaxed">
              {policy === 'terms' && (
                <>
                  <p>
                    These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern
                    your access to and use of the website{' '}
                    <strong>{COMPANY_INFO.legalName}</strong> (GSTIN:{' '}
                    {COMPANY_INFO.gstin}), with its head office at{' '}
                    {COMPANY_INFO.headOffice.address}, and branch office at{' '}
                    {COMPANY_INFO.branchOffice.address} (hereinafter &ldquo;the
                    Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
                    &ldquo;our&rdquo;).
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    1. Acceptance of Terms
                  </h2>
                  <p>
                    By accessing our website, requesting a quote, making a
                    booking, or making a payment, you agree to be bound by these
                    Terms. If you do not agree, please do not use the website or
                    our services.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    2. Services
                  </h2>
                  <p>
                    We provide residential and commercial interior design,
                    modular furniture, turnkey fit-outs, and construction
                    services. All services are subject to a signed work order or
                    design agreement which shall prevail in case of any conflict
                    with general website information.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    3. Quotations &amp; Estimates
                  </h2>
                  <p>
                    Quotations, estimates, and pricing shown on the website
                    (including the Price Calculator) are indicative only and not
                    a binding offer. Final pricing is confirmed only after a
                    site inspection and issuance of a formal quotation.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    4. Payments
                  </h2>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>All payments must be made in Indian Rupees (INR).</li>
                    <li>
                      A booking / advance payment is required to schedule work as
                      per the signed agreement.
                    </li>
                    <li>
                      Online payments are processed through a secure third-party
                      payment gateway.
                    </li>
                    <li>
                      The Company is not liable for bank charges, gateway
                      surcharges, or delays caused by the payment gateway or
                      issuing bank.
                    </li>
                  </ul>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    5. Warranty
                  </h2>
                  <p>
                    Workmanship warranty is offered as per the signed contract
                    (typically 1 to 10 years depending on the scope). Material
                    warranties are limited to those provided by the
                    manufacturer.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    6. Intellectual Property
                  </h2>
                  <p>
                    All content on this website — including designs, images,
                    text, logos, and layouts — is the property of{' '}
                    {COMPANY_INFO.legalName} and may not be reproduced without
                    written permission.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    7. Limitation of Liability
                  </h2>
                  <p>
                    In no event shall the Company be liable for any indirect,
                    incidental, or consequential damages arising out of the use
                    of this website or our services beyond the amount actually
                    paid by the customer for the specific service in question.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    8. Force Majeure
                  </h2>
                  <p>
                    The Company shall not be held responsible for any delay or
                    failure in performance caused by events beyond its
                    reasonable control including natural calamities, strikes,
                    government actions, or supply-chain disruptions.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    9. Governing Law &amp; Jurisdiction
                  </h2>
                  <p>
                    These Terms shall be governed by the laws of India. Any
                    dispute shall be subject to the exclusive jurisdiction of
                    the courts at Howrah, West Bengal.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    10. Contact
                  </h2>
                  <p>
                    For questions regarding these Terms, write to{' '}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="text-[#9A7448] underline"
                    >
                      {COMPANY_INFO.email}
                    </a>{' '}
                    or call {COMPANY_INFO.phoneDisplay}.
                  </p>
                </>
              )}

              {policy === 'privacy' && (
                <>
                  <p>
                    {COMPANY_INFO.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
                    &ldquo;our&rdquo;) respects your privacy and is committed to
                    protecting the personal information you share with us
                    through sahacarah.in.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    1. Information We Collect
                  </h2>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>
                      <strong>Contact information:</strong> name, phone number,
                      email, project address.
                    </li>
                    <li>
                      <strong>Project details:</strong> property type, area,
                      budget, service preferences.
                    </li>
                    <li>
                      <strong>Payment information:</strong> handled entirely by
                      our PCI-DSS compliant payment gateway partner. We do not
                      store card, UPI, or net-banking credentials on our
                      servers.
                    </li>
                    <li>
                      <strong>Technical data:</strong> IP address, browser,
                      device type, and pages visited.
                    </li>
                  </ul>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    2. How We Use Your Information
                  </h2>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>To respond to your enquiry and provide quotations.</li>
                    <li>To deliver services and process payments.</li>
                    <li>
                      To send project updates, invoices, and service
                      communication.
                    </li>
                    <li>
                      To improve our website and services (with consent where
                      required).
                    </li>
                  </ul>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    3. Sharing of Information
                  </h2>
                  <p>
                    We do not sell your personal data. We share limited data
                    only with payment gateway providers, logistics partners for
                    site delivery, or government/legal authorities where
                    required by law.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    4. Data Security &amp; Retention
                  </h2>
                  <p>
                    We use HTTPS/SSL encryption and access controls. We retain
                    personal data only as long as necessary to fulfil the
                    purposes for which it was collected or as required by
                    applicable law (typically 7 years for financial records).
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    5. Your Rights &amp; Grievance Officer
                  </h2>
                  <p>
                    You may request access, correction, or deletion of your
                    personal data by writing to{' '}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="text-[#9A7448] underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </p>
                  <p className="bg-[#FAF8F4] border border-[#E5DEC9] rounded-md p-4 text-xs">
                    <strong>{COMPANY_INFO.legalName}</strong>
                    <br />
                    Head Office: {COMPANY_INFO.headOffice.address}
                    <br />
                    Branch Office: {COMPANY_INFO.branchOffice.address}
                    <br />
                    Email: {COMPANY_INFO.email} | Phone:{' '}
                    {COMPANY_INFO.phoneDisplay}
                  </p>
                </>
              )}

              {policy === 'refund' && (
                <>
                  <p>
                    This Refund Policy applies to all payments received by{' '}
                    <strong>{COMPANY_INFO.legalName}</strong> through sahacarah.in
                    and our authorised payment gateway partners.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    1. Design Consultation Fee
                  </h2>
                  <p>
                    Fees paid for design consultation, site visits, or 3D design
                    drafts are <strong>non-refundable</strong>, as they cover
                    professional time and effort already delivered.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    2. Booking / Advance Payment
                  </h2>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>
                      Cancellation within <strong>48 hours</strong> of payment
                      and <strong>before</strong> any material procurement or
                      site work: <strong>90% refund</strong> (10% administrative
                      charges applicable).
                    </li>
                    <li>
                      Cancellation after 48 hours but before material
                      procurement: <strong>50% refund</strong>.
                    </li>
                    <li>
                      Cancellation after material procurement or commencement of
                      on-site work: <strong>Non-refundable</strong> (adjustable
                      against alternate services at the Company&apos;s
                      discretion).
                    </li>
                  </ul>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    3. Refund Processing &amp; Failed Transactions
                  </h2>
                  <p>
                    Approved refunds are processed within{' '}
                    <strong>7–10 business days</strong> to the original payment
                    method (banks may take 2–5 additional business days). Failed
                    or duplicate debits are automatically refunded within 5–7
                    business days.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    4. Non-Refundable Items
                  </h2>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>
                      Custom-made furniture and modular units already in
                      production.
                    </li>
                    <li>Imported or special-order materials.</li>
                    <li>Completed work or installed items.</li>
                  </ul>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    5. How to Request a Refund
                  </h2>
                  <p>
                    Send a written request from your registered email to{' '}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="text-[#9A7448] underline"
                    >
                      {COMPANY_INFO.email}
                    </a>{' '}
                    or call {COMPANY_INFO.phoneDisplay}.
                  </p>
                </>
              )}

              {policy === 'cancellation' && (
                <>
                  <p>
                    This Cancellation Policy explains how you can cancel a
                    consultation or booked project with{' '}
                    <strong>{COMPANY_INFO.legalName}</strong>.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    1. Consultation / Site Visit Cancellation
                  </h2>
                  <p>
                    Consultations and site visits may be rescheduled or
                    cancelled at least <strong>24 hours</strong> in advance at
                    no charge. Cancellations within 24 hours may attract a
                    nominal visit fee.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    2. Project Cancellation by Customer
                  </h2>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>
                      <strong>Before design finalisation:</strong> Booking
                      amount is refundable as per our{' '}
                      <Link
                        to="/refund-policy"
                        className="text-[#9A7448] underline"
                      >
                        Refund Policy
                      </Link>
                      .
                    </li>
                    <li>
                      <strong>
                        After design finalisation but before material
                        procurement:
                      </strong>{' '}
                      Design fees are non-refundable; balance refunded per
                      Refund Policy.
                    </li>
                    <li>
                      <strong>
                        After material procurement / work commencement:
                      </strong>{' '}
                      No cancellation permitted; the customer is liable for the
                      actual cost of materials procured and work completed.
                    </li>
                  </ul>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    3. Project Cancellation by the Company
                  </h2>
                  <p>
                    The Company reserves the right to cancel a project in cases
                    of non-payment, site inaccessibility, unsafe working
                    conditions, or violation of the signed contract. Applicable
                    refunds (if any) are issued after deducting incurred costs.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    4. How to Cancel &amp; Timeline
                  </h2>
                  <p>
                    Send a written cancellation request from your registered
                    email to{' '}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="text-[#9A7448] underline"
                    >
                      {COMPANY_INFO.email}
                    </a>{' '}
                    or call {COMPANY_INFO.phoneDisplay} with your invoice /
                    order number. Approved refunds are processed within 7–10
                    business days.
                  </p>
                </>
              )}

              {policy === 'shipping' && (
                <>
                  <p>
                    {COMPANY_INFO.legalName} primarily delivers interior design
                    and construction services on-site at the customer&apos;s
                    premises.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    1. Service Area
                  </h2>
                  <p>
                    We deliver services across{' '}
                    <strong>Kolkata, Howrah, and Hooghly</strong> districts of
                    West Bengal. Projects outside this area may be undertaken at
                    our discretion with additional travel and logistics charges.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    2. Delivery &amp; Project Timelines
                  </h2>
                  <div className="overflow-x-auto border border-[#E5DEC9] rounded-lg">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#F2EDE4] text-[#1C1A17]">
                        <tr>
                          <th className="p-3 font-semibold">Project Type</th>
                          <th className="p-3 font-semibold">Typical Timeline</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5DEC9]">
                        <tr>
                          <td className="p-3">Modular Kitchen</td>
                          <td className="p-3">4 – 6 weeks from design sign-off</td>
                        </tr>
                        <tr>
                          <td className="p-3">Wardrobe / Individual Units</td>
                          <td className="p-3">3 – 4 weeks</td>
                        </tr>
                        <tr>
                          <td className="p-3">Full 2BHK Turnkey Interior</td>
                          <td className="p-3">45 – 60 days</td>
                        </tr>
                        <tr>
                          <td className="p-3">Full 3BHK Turnkey Interior</td>
                          <td className="p-3">60 – 90 days</td>
                        </tr>
                        <tr>
                          <td className="p-3">Commercial Fit-out</td>
                          <td className="p-3">
                            Site-specific, communicated in quotation
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3">Land-to-House Construction</td>
                          <td className="p-3">8 – 14 months</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    3. Installation &amp; Transport
                  </h2>
                  <p>
                    All modular and interior products are installed by our
                    trained team at the customer&apos;s site. Within our core
                    service area, material transport to site and installation
                    are included in the quotation unless stated otherwise.
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1A17] pt-2">
                    4. Contact
                  </h2>
                  <p>
                    For delivery queries, contact{' '}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="text-[#9A7448] underline"
                    >
                      {COMPANY_INFO.email}
                    </a>{' '}
                    or call {COMPANY_INFO.phoneDisplay}.
                  </p>
                </>
              )}
            </article>
          </div>
        </div>
      </div>
    </div>
  );
};
