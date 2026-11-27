import React from 'react';
import { ArrowRight, Briefcase, Compass, Handshake, ShieldCheck } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { WORKSHOP_IMAGE_PATH } from '../data/demoData';
import { BridgeState, PageRoute } from '../types';

interface AboutImpactPageProps {
  state: BridgeState;
  onNavigate: (route: PageRoute) => void;
}

export const AboutImpactPage: React.FC<AboutImpactPageProps> = ({ state, onNavigate }) => {
  const confirmedConnections = state.mentorshipRequests.filter(
    (r) => r.status === 'Matched (Demo)',
  ).length;

  const indicators = [
    {
      indicator: 'Number of professional profiles created',
      currentDemoValue: String(1 + state.peerTalents.length),
      proposedTarget: '250+ profiles (6-month pilot target)',
      purpose: 'Measures accessible, privacy-safe onboarding of displaced professionals.',
    },
    {
      indicator: 'Number of mentorship requests',
      currentDemoValue: String(state.mentorshipRequests.length),
      proposedTarget: '180+ requests (6-month pilot target)',
      purpose: 'Tracks demand for local career advice, portfolio reviews, and sector guidance.',
    },
    {
      indicator: 'Number of mentor connections confirmed',
      currentDemoValue: String(confirmedConnections),
      proposedTarget: '120 confirmed pairs (6-month pilot target)',
      purpose: 'Measures successful skill- and language-matched mentoring pairs.',
    },
    {
      indicator: 'Number of opportunities published',
      currentDemoValue: String(state.opportunities.length),
      proposedTarget: '45+ placements (6-month pilot target)',
      purpose: 'Monitors employer participation across internships, returnships, and projects.',
    },
    {
      indicator: 'Number of participants gaining practical experience',
      currentDemoValue: String(state.applications.length),
      proposedTarget: '60+ participants (6-month pilot target)',
      purpose: 'Tracks hands-on local projects, fellowships, and volunteering completions.',
    },
    {
      indicator: 'Number of successful employment or fellowship transitions',
      currentDemoValue: 'Not yet measured (Prototype)',
      proposedTarget: '30+ transitions (12-month illustrative target)',
      purpose: 'Long-term outcome indicator requiring post-pilot employer follow-up.',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold text-[#0F766E]">
            About & Impact · Track 3 Prototype
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-[#102A43] sm:text-4xl">
            Addressing Skilled Refugee Underemployment & Brain Waste
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#243B53]">
            Across host economies, highly trained refugees—from software developers and civil
            engineers to healthcare analysts and educators—frequently spend years locked out of
            their professions. The barrier is rarely lack of capability; it is the absence of local
            work experience, local professional references, and welcoming industry networks.
          </p>
          <p className="mt-3 text-base leading-relaxed text-[#243B53]">
            Refugee Talent Bridge is an independent hackathon prototype created in alignment with
            the ILO Mini-Hackathon Track 3 theme: <em>Local Experience & Professional Networks</em>.
            It is not an official ILO service and does not claim ILO endorsement.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <ResilientImage
              src={WORKSHOP_IMAGE_PATH}
              alt="Collaborative mentorship and career workshop"
              fallbackTitle="Refugee Talent Bridge"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* SDG Section */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-[#102A43]">
          Sustainable Development Goals Alignment
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2 text-[#0F766E]">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono-tabular text-xs font-bold">SDG 8</span>
            </div>
            <h3 className="font-display mt-2 text-lg font-bold text-[#102A43]">
              Decent Work & Economic Growth
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#243B53]">
              Creates structured entry points—returnships, short-term projects, and skills-based
              placements—so displaced professionals can re-enter careers matching their expertise.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2 text-[#0F766E]">
              <Compass className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono-tabular text-xs font-bold">SDG 10</span>
            </div>
            <h3 className="font-display mt-2 text-lg font-bold text-[#102A43]">
              Reduced Inequalities
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#243B53]">
              Uses transparent matching criteria focused strictly on skills, experience, and career
              goals—never nationality, legal status, ethnicity, or religion.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2 text-[#0F766E]">
              <Handshake className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono-tabular text-xs font-bold">SDG 17</span>
            </div>
            <h3 className="font-display mt-2 text-lg font-bold text-[#102A43]">
              Partnerships for the Goals
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#243B53]">
              Connects individual industry mentors, cooperatives, NGOs, and hiring partners around
              measurable practical experience sprints.
            </p>
          </div>
        </div>
      </section>

      {/* Measurable Proposed Indicators */}
      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#0F766E]">
              Proposed Evaluation Framework (No Invented Actual Outcomes)
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#102A43]">
              Measurable Proposed Impact Indicators
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <ShieldCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            Pilot targets clearly separated from live browser demo counts
          </span>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-[#F5F8FA] text-xs font-semibold text-[#102A43]">
              <tr>
                <th className="px-4 py-3">Proposed Indicator</th>
                <th className="px-4 py-3">Live Demo State</th>
                <th className="px-4 py-3">Illustrative Pilot Target</th>
                <th className="px-4 py-3">What It Measures</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {indicators.map((row) => (
                <tr key={row.indicator}>
                  <td className="px-4 py-3.5 font-semibold text-[#102A43]">{row.indicator}</td>
                  <td className="font-mono-tabular px-4 py-3.5 text-xs font-semibold text-[#0F766E]">
                    {row.currentDemoValue}
                  </td>
                  <td className="font-mono-tabular px-4 py-3.5 text-xs text-slate-600">
                    {row.proposedTarget}
                  </td>
                  <td className="px-4 py-3.5 text-xs leading-relaxed text-[#243B53]">
                    {row.purpose}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0D655E]"
          >
            <span>Create or Edit Your Profile</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mentors')}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-[#102A43] hover:bg-slate-50"
          >
            <span>Explore Mentors</span>
          </button>
        </div>
      </section>
    </div>
  );
};
