import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  FolderKanban,
  ShieldAlert,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { ConfirmModal } from '../components/ConfirmModal';
import { BridgeState, Opportunity, PageRoute } from '../types';
import {
  calculateProfileCompletion,
  matchMentorsToTalent,
  matchOpportunitiesToTalent,
} from '../utils/matching';

interface DashboardPageProps {
  state: BridgeState;
  onNavigate: (route: PageRoute) => void;
  onToggleSaveOpportunity: (opp: Opportunity) => void;
  onWithdrawRequest: (requestId: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  state,
  onNavigate,
  onToggleSaveOpportunity,
  onWithdrawRequest,
}) => {
  const [withdrawId, setWithdrawId] = useState<string | null>(null);

  const completion = useMemo(
    () => calculateProfileCompletion(state.activeTalent),
    [state.activeTalent],
  );
  const suggestedMentors = useMemo(
    () => matchMentorsToTalent(state.activeTalent, state.mentors).slice(0, 3),
    [state.activeTalent, state.mentors],
  );
  const recommendedOpportunities = useMemo(
    () => matchOpportunitiesToTalent(state.activeTalent, state.opportunities).slice(0, 3),
    [state.activeTalent, state.opportunities],
  );
  const savedOpportunities = useMemo(
    () => state.opportunities.filter((o) => state.savedOpportunityIds.includes(o.id)),
    [state.opportunities, state.savedOpportunityIds],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Welcome Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#0F766E]">
            Personal Workspace · LocalStorage Demonstration
          </p>
          <h1 className="font-display mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
            Welcome back, {state.activeTalent.fullName}
          </h1>
          <p className="mt-1 text-sm text-[#243B53]">
            {state.activeTalent.field} · {state.activeTalent.location} ·{' '}
            {state.activeTalent.yearsExperience} yrs experience
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#102A43] hover:bg-slate-50 whitespace-nowrap"
          >
            <UserCheck className="h-4 w-4" aria-hidden="true" />
            <span>Edit Profile</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#102A43] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A5F] whitespace-nowrap"
          >
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            <span>Admin Demo</span>
          </button>
        </div>
      </div>

      {/* Top KPI Summary Grid */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Profile Completion</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#0F766E]">
            {completion.percentage}%
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#0F766E]"
              style={{ width: `${completion.percentage}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Mentorship Requests</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#102A43]">
            {state.mentorshipRequests.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Saved locally (demo)</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Saved Opportunities</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#102A43]">
            {savedOpportunities.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {state.applications.length} demo application{state.applications.length === 1 ? '' : 's'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Portfolio Status</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#102A43]">
            {state.activeTalent.projects.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Project{state.activeTalent.projects.length === 1 ? '' : 's'} ·{' '}
            {state.activeTalent.certificates.length} certificate
            {state.activeTalent.certificates.length === 1 ? '' : 's'}
          </p>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Left 8 columns */}
        <div className="space-y-6 lg:col-span-8">
          {/* Suggested Mentors */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#102A43]">Suggested Mentors</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('mentors')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline whitespace-nowrap"
              >
                <span>View all</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {suggestedMentors.map(({ item: mentor, reasons }) => (
                <div
                  key={mentor.id}
                  className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#102A43]">
                      {mentor.name}
                    </h3>
                    <p className="text-xs text-[#0F766E]">
                      {mentor.role} · {mentor.field}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{reasons.slice(0, 2).join(' · ')}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('mentors')}
                    className="min-h-[38px] self-start rounded-lg bg-[#102A43] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E3A5F] sm:self-center whitespace-nowrap"
                  >
                    Request Mentorship
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Recommended Opportunities */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#102A43]">
                  Recommended Opportunities
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('opportunities')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline whitespace-nowrap"
              >
                <span>Explore all</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {recommendedOpportunities.map(({ item: opp, reasons }) => {
                const isSaved = state.savedOpportunityIds.includes(opp.id);
                return (
                  <div
                    key={opp.id}
                    className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-xs text-slate-500">
                        {opp.type} · {opp.location}
                      </p>
                      <h3 className="font-display text-sm font-bold text-[#102A43]">{opp.title}</h3>
                      <p className="mt-1 text-xs text-slate-600">
                        {reasons.slice(0, 2).join(' · ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <button
                        type="button"
                        onClick={() => onToggleSaveOpportunity(opp)}
                        className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                          isSaved
                            ? 'border-[#0F766E]/30 bg-[#0F766E]/10 text-[#0F766E]'
                            : 'border-slate-300 bg-white text-[#102A43] hover:bg-slate-50'
                        }`}
                      >
                        {isSaved ? 'Saved' : 'Save'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('opportunities')}
                        className="min-h-[38px] rounded-lg bg-[#0F766E] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0D655E] whitespace-nowrap"
                      >
                        Open
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Mentorship Requests */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#102A43]">
                Your Mentorship Requests
              </h2>
              <span className="font-mono-tabular text-xs text-slate-500">
                {state.mentorshipRequests.length} total
              </span>
            </div>

            {state.mentorshipRequests.length === 0 ? (
              <div className="mt-4 rounded-lg bg-[#F5F8FA] p-5 text-center">
                <p className="text-sm font-medium text-[#102A43]">
                  You have not submitted any mentorship requests yet.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('mentors')}
                  className="mt-3 min-h-[40px] rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white"
                >
                  Browse Mentors
                </button>
              </div>
            ) : (
              <ul className="mt-4 space-y-3">
                {state.mentorshipRequests.map((req) => (
                  <li
                    key={req.id}
                    className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-[#F5F8FA] p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#0F766E]">
                        {req.status} · {req.createdAt}
                      </p>
                      <p className="font-display text-sm font-bold text-[#102A43]">
                        {req.mentorName} ({req.mentorField})
                      </p>
                      <p className="mt-1 text-xs text-[#243B53]">Goal: {req.careerGoal}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setWithdrawId(req.id)}
                      aria-label={`Withdraw request to ${req.mentorName}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 self-start rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700 sm:self-center"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Withdraw</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Right 4 columns */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Portfolio Status */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2">
              <FolderKanban className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-[#102A43]">Portfolio Status</h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#243B53]">
              You currently have{' '}
              <strong className="font-mono-tabular">{state.activeTalent.projects.length}</strong>{' '}
              portfolio project{state.activeTalent.projects.length === 1 ? '' : 's'} and{' '}
              <strong className="font-mono-tabular">
                {state.activeTalent.certificates.length}
              </strong>{' '}
              certificate{state.activeTalent.certificates.length === 1 ? '' : 's'} ready for mentor
              review.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="mt-4 min-h-[40px] w-full rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D655E]"
            >
              Manage Portfolio
            </button>
          </section>

          {/* Saved Opportunities */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-[#102A43]">
                Saved Opportunities
              </h2>
            </div>

            {savedOpportunities.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Bookmark opportunities in the directory to track deadlines here.
              </p>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {savedOpportunities.map((opp) => (
                  <li key={opp.id} className="border-b border-slate-100 pb-2.5 last:border-0 last:pb-0">
                    <p className="text-xs font-semibold text-[#102A43]">{opp.title}</p>
                    <p className="text-xs text-slate-500">
                      {opp.organization} · Due {opp.deadline}
                    </p>
                    <div className="mt-1.5 flex gap-3 text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => onNavigate('opportunities')}
                        className="text-[#0F766E] hover:underline"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSaveOpportunity(opp)}
                        className="text-slate-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Recent Activity */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-[#102A43]">Recent Activity</h2>
            <ul className="mt-3 space-y-3">
              {state.activities.slice(0, 6).map((act) => (
                <li key={act.id} className="border-b border-slate-100 pb-2.5 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#102A43]">{act.action}</p>
                    <span className="font-mono-tabular text-[11px] text-slate-400">
                      {act.timestamp}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">{act.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <ConfirmModal
        open={Boolean(withdrawId)}
        title="Withdraw Mentorship Request?"
        description="This removes the demonstration mentorship request from your browser storage."
        confirmLabel="Withdraw Request"
        onCancel={() => setWithdrawId(null)}
        onConfirm={() => {
          if (withdrawId) {
            onWithdrawRequest(withdrawId);
          }
          setWithdrawId(null);
        }}
      />
    </div>
  );
};
