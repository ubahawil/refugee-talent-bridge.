import React, { useMemo } from 'react';
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Compass,
  Globe2,
  Handshake,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import {
  HERO_IMAGE_PATH,
  ILLUSTRATIVE_IMPACT_STATS,
  SAMPLE_TESTIMONIALS,
  WORKSHOP_IMAGE_PATH,
} from '../data/demoData';
import { BridgeState, Opportunity, PageRoute } from '../types';

interface HomePageProps {
  state: BridgeState;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onToggleSaveOpportunity: (opp: Opportunity) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  state,
  onNavigate,
  onToggleSaveOpportunity,
}) => {
  const featuredOpportunities = useMemo(() => state.opportunities.slice(0, 3), [state.opportunities]);
  const featuredMentors = useMemo(() => state.mentors.slice(0, 3), [state.mentors]);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-16">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#0F766E]">
                Track 3 Prototype · Local Experience & Professional Networks
              </p>
              <h1 className="font-display mt-3 text-balance text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl lg:leading-[1.1]">
                Your Skills Deserve an Opportunity.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#243B53] sm:text-lg">
                Connect with professional mentors, gain local experience, build your portfolio, and
                access opportunities that help your career move forward.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('mentors')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D655E] whitespace-nowrap shrink-0"
                >
                  <span>Find a Mentor</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('opportunities')}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#102A43]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#102A43] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  Explore Opportunities
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('profile')}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#F4B860]/25 px-5 py-2.5 text-sm font-semibold text-[#102A43] transition-colors hover:bg-[#F4B860]/40 whitespace-nowrap shrink-0"
                >
                  Create Your Profile
                </button>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                  No immigration documents required
                </span>
                <span aria-hidden="true">·</span>
                <span>Skills-first transparent matching</span>
                <span aria-hidden="true">·</span>
                <span>LocalStorage demo persistence</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-64 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-80 lg:h-full lg:min-h-[380px]">
                <ResilientImage
                  src={HERO_IMAGE_PATH}
                  alt="A mentor and a skilled professional collaborating over technical project documentation on a laptop"
                  fallbackTitle="Refugee Talent Bridge"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102A43]/85 via-[#102A43]/40 to-transparent p-5 text-white">
                  <p className="text-xs font-medium text-[#F4B860]">
                    Illustrative Collaboration Preview
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    Translating international expertise into recognized local project portfolios.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column Illustrative Impact Strip below hero split */}
          <div className="mt-10 border-t border-slate-200 pt-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xs font-semibold tracking-wide text-slate-500">
                Illustrative Demonstration Targets (Sample Prototype Figures)
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-xs font-semibold text-[#0F766E] hover:underline"
              >
                View impact framework
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {ILLUSTRATIVE_IMPACT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-[#F5F8FA] p-4"
                >
                  <p className="font-display text-2xl font-bold text-[#102A43] tabular-nums sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#243B53]">{stat.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{stat.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Introduction to the Problem */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <ResilientImage
                src={WORKSHOP_IMAGE_PATH}
                alt="Professionals and industry mentors participating in a career portfolio workshop"
                fallbackTitle="Career Workshop"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#0F766E]">The Challenge We Address</p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
              Closing the local experience and professional network gap
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#243B53]">
              Thousands of engineers, healthcare specialists, educators, analysts, and finance
              professionals enter new countries with verified degrees and years of practical
              capability—yet face &ldquo;brain waste&rdquo; because hiring systems ask for local
              work experience and local references before offering a first role.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#243B53]">
              Refugee Talent Bridge focuses on practical bridges: structured mentorship, short-term
              skills-based placements, verifiable project portfolios, and welcoming industry
              communities that focus strictly on what you can build and contribute.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#102A43] transition-colors hover:bg-slate-50"
              >
                <span>Read About & Impact</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How the Platform Works — Three-Step Process */}
      <section id="how-it-works" className="border-y border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0F766E]">How It Works</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
              A clear three-step path to local recognition
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-[#F5F8FA] p-6">
              <p className="font-mono-tabular text-xs font-semibold text-[#0F766E]">01. Build</p>
              <h3 className="font-display mt-2 text-lg font-bold text-[#102A43]">
                Create a Skills-First Profile
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#243B53]">
                Document your technical skills, languages, career goals, and prior projects in a
                structured portfolio—with zero immigration papers or sensitive legal documents
                requested.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F5F8FA] p-6">
              <p className="font-mono-tabular text-xs font-semibold text-[#0F766E]">02. Connect</p>
              <h3 className="font-display mt-2 text-lg font-bold text-[#102A43]">
                Match with Mentors & Peers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#243B53]">
                Review transparent recommendations matched solely on skills, sector, and goals.
                Request portfolio feedback, interview coaching, and industry introductions.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F5F8FA] p-6">
              <p className="font-mono-tabular text-xs font-semibold text-[#0F766E]">03. Apply</p>
              <h3 className="font-display mt-2 text-lg font-bold text-[#102A43]">
                Gain Practical Local Experience
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#243B53]">
                Discover internships, fellowships, returnships, and short-term remote projects that
                build local employer references and strengthen your career trajectory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Opportunities */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0F766E]">Sample Demonstration Listings</p>
            <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
              Featured Opportunities
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('opportunities')}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:underline whitespace-nowrap"
          >
            <span>Browse all {state.opportunities.length} opportunities</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {featuredOpportunities.map((opp) => {
            const isSaved = state.savedOpportunityIds.includes(opp.id);
            return (
              <article
                key={opp.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs font-medium text-slate-500">
                      {opp.field} · {opp.type} · {opp.isRemote ? 'Remote' : opp.location}
                    </p>
                    <button
                      type="button"
                      onClick={() => onToggleSaveOpportunity(opp)}
                      aria-label={isSaved ? `Remove ${opp.title} from saved` : `Save ${opp.title}`}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isSaved
                          ? 'border-[#0F766E]/30 bg-[#0F766E]/10 text-[#0F766E]'
                          : 'border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-[#102A43]'
                      }`}
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-bold text-[#102A43]">
                    {opp.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#0F766E]">{opp.organization}</p>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#243B53]">
                    {opp.description}
                  </p>
                  <p className="mt-3 text-xs text-slate-600">
                    Skills: {opp.requiredSkills.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="font-mono-tabular text-xs text-slate-500">
                    {opp.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('opportunities')}
                    className="text-sm font-semibold text-[#0F766E] hover:underline whitespace-nowrap"
                  >
                    View details
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Featured Mentors */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0F766E]">
                Sample Mentor Profiles (Demonstration Data)
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
                Featured Mentors
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('mentors')}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:underline whitespace-nowrap"
            >
              <span>View mentor directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {featuredMentors.map((mentor) => (
              <article
                key={mentor.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F5F8FA] p-5"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <ResilientImage
                      src={mentor.avatarUrl}
                      alt={`Portrait of ${mentor.name}`}
                      fallbackTitle={mentor.name}
                      className="h-14 w-14 shrink-0 rounded-xl border border-slate-200 object-cover"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display truncate text-base font-bold text-[#102A43]">
                        {mentor.name}
                      </h3>
                      <p className="truncate text-xs font-medium text-[#0F766E]">{mentor.role}</p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {mentor.field} · {mentor.experienceYears} yrs exp
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#243B53]">
                    {mentor.bio}
                  </p>
                  <p className="mt-3 text-xs text-slate-600">
                    Languages: {mentor.languages.join(', ')}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-4">
                  <span className="text-xs text-slate-500">{mentor.availability}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('mentors')}
                    className="inline-flex min-h-[36px] items-center rounded-lg bg-[#102A43] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E3A5F] whitespace-nowrap"
                  >
                    Request Mentorship
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SDG 8, 10, 17 Alignment */}
      <section className="border-t border-slate-200 bg-[#102A43] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#F4B860]">Global Framework Alignment</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Supporting Sustainable Development Goals 8, 10, and 17
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-white/15 bg-white/5 p-6">
              <div className="flex items-center gap-2.5 text-[#F4B860]">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono-tabular text-xs font-semibold">SDG 8</span>
              </div>
              <h3 className="font-display mt-3 text-lg font-bold text-white">
                Decent Work & Economic Growth
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Reducing skilled underemployment by connecting displaced professionals with
                returnships, internships, and skills-aligned career transitions.
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/5 p-6">
              <div className="flex items-center gap-2.5 text-[#F4B860]">
                <Compass className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono-tabular text-xs font-semibold">SDG 10</span>
              </div>
              <h3 className="font-display mt-3 text-lg font-bold text-white">
                Reduced Inequalities
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Replacing opaque referral barriers with transparent, skills-based matching that
                never relies on nationality, legal status, ethnicity, or religion.
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/5 p-6">
              <div className="flex items-center gap-2.5 text-[#F4B860]">
                <Handshake className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono-tabular text-xs font-semibold">SDG 17</span>
              </div>
              <h3 className="font-display mt-3 text-lg font-bold text-white">
                Partnerships for the Goals
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Bringing together individual industry mentors, employers, civic organizations, and
                peer communities around practical local experience projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#0F766E]">
            Sample Content · Illustrative Stories
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
            How local experience builds momentum
          </h2>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <p className="text-base leading-relaxed text-[#243B53]">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-5 border-t border-slate-100 pt-4">
                <p className="font-display text-sm font-bold text-[#102A43]">{item.name}</p>
                <p className="text-xs text-slate-600">
                  {item.role} · {item.outcome}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-xl font-bold text-[#102A43] sm:text-2xl">
              Ready to explore the platform workspace?
            </h2>
            <p className="mt-1 text-sm text-[#243B53]">
              Update your skills profile, inspect your tailored matches, or build your project
              portfolio.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D655E] whitespace-nowrap"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Open User Dashboard</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('network')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              <span>Explore Network</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
