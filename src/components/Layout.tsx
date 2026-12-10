import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '@/src/contexts/AuthContext';
import { COMPANY_INFO } from '@/src/data/sahacarahData';
import {
  OfflineIndicator,
  PWAInstallButton,
} from '@/src/components/PWAInstallButton';

export const Layout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user, profile, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const handleLogout = async () => {
    setAccountMenuOpen(false);
    setMobileOpen(false);
    await signOut();
    navigate('/login', { replace: true });
  };

  const navLinks = [
    { label: 'Services', to: '/services' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Calculator', to: '/pricing' },
    { label: 'Pricing', to: '/product-pricing' },
    { label: 'Contact', to: '/contact' },
  ];

  const secondaryLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Pricing Calculator', to: '/pricing' },
    { label: 'Product Pricing', to: '/product-pricing' },
    { label: 'Community', to: '/community' },
    { label: 'Install App', to: '/install' },
    { label: 'Contact', to: '/contact' },
  ];

  const displayName =
    profile?.full_name || user?.email?.split('@')[0] || 'Account';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1A17]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5DEC9]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-xl md:text-2xl font-semibold tracking-tight text-[#1C1A17] whitespace-nowrap shrink-0"
          >
            Sahacarah Interior
          </Link>

          {/* Zone 2: 5 Concise Single-Line Text Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b ${
                    isActive
                      ? 'text-[#1C1A17] border-[#9A7448]'
                      : 'text-[#5B534B] border-transparent hover:text-[#1C1A17] hover:border-[#C8A67D]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action / Account Menu */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:block">
              <PWAInstallButton variant="compact" />
            </div>

            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setAccountMenuOpen((o) => !o)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-xs font-medium hover:bg-[#2B2723] transition-colors whitespace-nowrap shrink-0"
              >
                <User className="w-3.5 h-3.5 text-[#B88B58]" />
                <span className="max-w-[140px] truncate">{displayName}</span>
              </button>

              {accountMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setAccountMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-60 rounded-lg bg-white border border-[#E5DEC9] shadow-lg py-2 z-50">
                    <div className="px-4 py-2.5 border-b border-[#F2EDE4]">
                      <p className="text-xs font-medium text-[#1C1A17] truncate">
                        {displayName}
                      </p>
                      <p className="text-[11px] text-[#787067] truncate">
                        {user?.email}
                      </p>
                    </div>
                    <Link
                      to="/dashboard"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#1C1A17] hover:bg-[#FAF8F4]"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#9A7448]" />
                      Client Dashboard
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setAccountMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#1C1A17] hover:bg-[#FAF8F4]"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#9A7448]" />
                        Admin Dashboard
                      </Link>
                    )}
                    <Link
                      to="/about"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-[#5B534B] hover:bg-[#FAF8F4] hover:text-[#1C1A17]"
                    >
                      About Sahacarah
                    </Link>
                    <Link
                      to="/community"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-[#5B534B] hover:bg-[#FAF8F4] hover:text-[#1C1A17]"
                    >
                      Community
                    </Link>
                    <Link
                      to="/install"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-[#5B534B] hover:bg-[#FAF8F4] hover:text-[#1C1A17]"
                    >
                      Install Mobile App
                    </Link>
                    <div className="mt-1 pt-1 border-t border-[#F2EDE4]">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-[#8F2D2D] hover:bg-[#FAF8F4] text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2 rounded-md border border-[#E5DEC9] text-[#1C1A17] hover:bg-[#F2EDE4] min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E5DEC9] bg-[#FAF8F4] px-5 py-5 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {secondaryLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-md text-sm font-medium text-[#1C1A17] bg-[#F2EDE4]/60 hover:bg-[#F2EDE4]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="pt-3 border-t border-[#E5DEC9] flex flex-col gap-2">
              <Link
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium"
              >
                <LayoutDashboard className="w-4 h-4 text-[#B88B58]" />
                Client Dashboard
              </Link>
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-md border border-[#9A7448] text-[#1C1A17] text-sm font-medium"
                >
                  <ShieldCheck className="w-4 h-4 text-[#9A7448]" />
                  Admin Dashboard
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2.5 rounded-md border border-[#E5DEC9] text-sm text-[#8F2D2D] font-medium"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Footer */}
      <footer className="bg-[#1C1A17] text-[#E5DEC9] border-t border-[#2B2723]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-4">
              <p className="font-display text-2xl font-semibold text-[#FAF8F4]">
                Sahacarah Interior
              </p>
              <p className="text-sm text-[#C4BCB2] leading-relaxed">
                Operated by {COMPANY_INFO.legalName} (previously{' '}
                {COMPANY_INFO.formerName}). End-to-end residential interiors,
                commercial fit-outs, and land-to-house construction across{' '}
                {COMPANY_INFO.serviceAreas.join(', ')}.
              </p>
              <p className="text-xs font-mono text-[#9A9186]">
                GSTIN: {COMPANY_INFO.gstin}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg text-[#FAF8F4] font-semibold">
                Explore
              </h3>
              <ul className="space-y-2 text-sm text-[#C4BCB2]">
                <li>
                  <Link to="/services" className="hover:text-[#B88B58] transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-[#B88B58] transition-colors">
                    Project Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="hover:text-[#B88B58] transition-colors">
                    Pricing Calculator
                  </Link>
                </li>
                <li>
                  <Link to="/product-pricing" className="hover:text-[#B88B58] transition-colors">
                    Product Pricing
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#B88B58] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/community" className="hover:text-[#B88B58] transition-colors">
                    Community
                  </Link>
                </li>
                <li>
                  <Link to="/install" className="hover:text-[#B88B58] transition-colors">
                    Install App
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg text-[#FAF8F4] font-semibold">
                Offices &amp; Contact
              </h3>
              <div className="space-y-3 text-sm text-[#C4BCB2]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B88B58] shrink-0 mt-1" />
                  <p>
                    <strong className="text-[#FAF8F4]">Head Office:</strong>{' '}
                    {COMPANY_INFO.headOffice.address}
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B88B58] shrink-0 mt-1" />
                  <p>
                    <strong className="text-[#FAF8F4]">Branch Office:</strong>{' '}
                    {COMPANY_INFO.branchOffice.address}
                  </p>
                </div>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-2.5 hover:text-[#B88B58] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B88B58] shrink-0" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-center gap-2.5 hover:text-[#B88B58] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#B88B58] shrink-0" />
                  {COMPANY_INFO.email}
                </a>
                <p className="text-xs text-[#9A9186]">{COMPANY_INFO.hours}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg text-[#FAF8F4] font-semibold">
                Legal &amp; Policies
              </h3>
              <ul className="space-y-2 text-sm text-[#C4BCB2]">
                <li>
                  <Link to="/terms-and-conditions" className="hover:text-[#B88B58] transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="hover:text-[#B88B58] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/refund-policy" className="hover:text-[#B88B58] transition-colors">
                    Refund Policy
                  </Link>
                </li>
                <li>
                  <Link to="/cancellation-policy" className="hover:text-[#B88B58] transition-colors">
                    Cancellation Policy
                  </Link>
                </li>
                <li>
                  <Link to="/shipping-and-delivery" className="hover:text-[#B88B58] transition-colors">
                    Shipping &amp; Delivery
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#2B2723] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-[#9A9186]">
            <p>
              © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights
              reserved.
            </p>
            <p>
              Kolkata · Howrah · Hooghly — {COMPANY_INFO.googleRating}★ Google
              Rating ({COMPANY_INFO.googleReviewCount} Reviews)
            </p>
          </div>
        </div>
      </footer>

      {/* Verified WhatsApp Contact CTA */}
      <a
        href={COMPANY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sahacarah Interior on WhatsApp"
        title="WhatsApp Sahacarah Interior (+91 70038 53453)"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#1C1A17] border border-[#B88B58] text-[#B88B58] flex items-center justify-center shadow-lg hover:bg-[#2B2723] transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
      </a>

      <OfflineIndicator />
    </div>
  );
};
