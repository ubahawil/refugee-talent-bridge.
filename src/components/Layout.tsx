import React, { useState } from 'react';
import {
  Briefcase,
  Compass,
  FolderKanban,
  Home,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { PageRoute } from '../types';

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentRoute, onNavigate, children }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNav = (route: PageRoute, sectionId?: string) => {
    setDrawerOpen(false);
    onNavigate(route, sectionId);
  };

  const desktopLinks: Array<{ label: string; route: PageRoute }> = [
    { label: 'Mentors', route: 'mentors' },
    { label: 'Opportunities', route: 'opportunities' },
    { label: 'Network', route: 'network' },
    { label: 'Portfolio', route: 'portfolio' },
    { label: 'Impact', route: 'about' },
  ];

  const mobileBottomTabs: Array<{
    label: string;
    route: PageRoute;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { label: 'Home', route: 'home', icon: Home },
    { label: 'Mentors', route: 'mentors', icon: Users },
    { label: 'Opportunities', route: 'opportunities', icon: Briefcase },
    { label: 'Network', route: 'network', icon: Compass },
    { label: 'Dashboard', route: 'dashboard', icon: LayoutDashboard },
  ];

  const drawerLinks: Array<{
    label: string;
    route: PageRoute;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { label: 'Home', route: 'home', icon: Home },
    { label: 'User Dashboard', route: 'dashboard', icon: LayoutDashboard },
    { label: 'Talent Profile', route: 'profile', icon: UserCheck },
    { label: 'Find a Mentor', route: 'mentors', icon: Users },
    { label: 'Opportunities', route: 'opportunities', icon: Briefcase },
    { label: 'Professional Network', route: 'network', icon: Compass },
    { label: 'Portfolio Builder', route: 'portfolio', icon: FolderKanban },
    { label: 'About & Impact', route: 'about', icon: ShieldCheck },
    { label: 'Admin Demo', route: 'admin', icon: ShieldCheck },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F8FA] text-[#243B53]">
      {/* Top Navigation Bar — 3-Zone Contract on Desktop, Compact 52px App Bar on Mobile */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-13 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="font-display text-left text-base font-bold tracking-tight text-[#102A43] transition-opacity hover:opacity-80 sm:text-lg whitespace-nowrap shrink-0"
          >
            Refugee Talent Bridge
          </button>

          {/* Zone 2: 5 concise single-line text nav links (Desktop) */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {desktopLinks.map((link) => {
              const active = currentRoute === link.route;
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => handleNav(link.route)}
                  className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    active
                      ? 'border-[#0F766E] text-[#102A43] font-semibold'
                      : 'border-transparent text-[#243B53]/80 hover:border-slate-300 hover:text-[#102A43]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Desktop) + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className="hidden min-h-[40px] items-center justify-center rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0D655E] md:inline-flex whitespace-nowrap shrink-0"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-lg text-[#102A43] transition-colors hover:bg-slate-100 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#102A43]/45 backdrop-blur-xs md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="ml-auto flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <span className="font-display text-base font-bold text-[#102A43]">Menu</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="space-y-1">
                {drawerLinks.map((item) => {
                  const Icon = item.icon;
                  const active = currentRoute === item.route;
                  return (
                    <li key={item.route}>
                      <button
                        type="button"
                        onClick={() => handleNav(item.route)}
                        className={`flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                          active
                            ? 'bg-[#0F766E]/10 text-[#0F766E] font-semibold'
                            : 'text-[#243B53] hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 border-t border-slate-200 pt-4 px-2 space-y-1">
                <button
                  type="button"
                  onClick={() => handleNav('privacy')}
                  className="flex min-h-[40px] w-full items-center rounded-lg px-2 text-sm text-slate-600 hover:bg-slate-100"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('terms')}
                  className="flex min-h-[40px] w-full items-center rounded-lg px-2 text-sm text-slate-600 hover:bg-slate-100"
                >
                  Terms of Use
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="flex min-h-[40px] w-full items-center rounded-lg px-2 text-sm text-slate-600 hover:bg-slate-100"
                >
                  Contact & Feedback
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Main Content Viewport */}
      <main className="flex-1 pb-20 md:pb-0">{children}</main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-[#102A43] text-slate-200 pb-20 md:pb-0">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <p className="font-display text-lg font-bold text-white">Refugee Talent Bridge</p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                Your Skills Deserve an Opportunity. Connecting displaced professionals with
                mentorship, practical experience placements, portfolio guidance, and industry
                communities.
              </p>
              <p className="mt-4 max-w-lg text-xs leading-relaxed text-slate-300/90">
                Independent hackathon prototype developed in alignment with the ILO Mini-Hackathon
                Track 3 theme (Local Experience & Professional Networks). This prototype is not an
                official ILO platform and does not imply ILO endorsement. All sample profiles,
                listings, and metrics are illustrative demonstration data stored locally in your
                browser.
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-white">Platform</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('about')}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('home', 'how-it-works')}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    How It Works
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('mentors')}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    Find a Mentor
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('opportunities')}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    Opportunities
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('network')}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    Professional Network
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-white">Workspace & Governance</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('profile')}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    Talent Profile
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('portfolio')}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    Portfolio Builder
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('admin')}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    Admin Demo
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('privacy')}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('terms')}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    Terms of Use
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('contact')}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-slate-700/70 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Refugee Talent Bridge · Track 3 Prototype (SDG 8, SDG 10, SDG 17)</p>
            <p>Privacy-by-Design · Demonstration data persisted locally via LocalStorage</p>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar — 56px height, >=44px touch targets */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe md:hidden"
      >
        <div className="grid h-14 grid-cols-5 items-center">
          {mobileBottomTabs.map((tab) => {
            const Icon = tab.icon;
            const active = currentRoute === tab.route;
            return (
              <button
                key={tab.route}
                type="button"
                onClick={() => handleNav(tab.route)}
                className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                  active ? 'text-[#0F766E] font-semibold' : 'text-slate-600 hover:text-[#102A43]'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="text-[11px] leading-none tracking-tight whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
