import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Info,
  Search,
  X,
} from 'lucide-react';
import { OPPORTUNITY_TYPES, PROFESSIONAL_CATEGORIES } from '../data/demoData';
import {
  Opportunity,
  OpportunityApplication,
  TalentProfile,
} from '../types';
import { isValidVerifiedHttpUrl, matchOpportunitiesToTalent } from '../utils/matching';

interface OpportunitiesPageProps {
  talent: TalentProfile;
  opportunities: Opportunity[];
  savedOpportunityIds: string[];
  applications: OpportunityApplication[];
  onToggleSave: (opp: Opportunity) => void;
  onSubmitApplication: (opp: Opportunity, coverNote: string) => void;
}

export const OpportunitiesPage: React.FC<OpportunitiesPageProps> = ({
  talent,
  opportunities,
  savedOpportunityIds,
  applications,
  onToggleSave,
  onSubmitApplication,
}) => {
  const [search, setSearch] = useState('');
  const [selectedField, setSelectedField] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [remoteFilter, setRemoteFilter] = useState<'all' | 'remote' | 'onsite'>('all');
  const [savedOnly, setSavedOnly] = useState(false);

  const [applyingOpp, setApplyingOpp] = useState<Opportunity | null>(null);
  const [coverNote, setCoverNote] = useState('');
  const [applyError, setApplyError] = useState('');

  const matchedOpportunities = useMemo(
    () => matchOpportunitiesToTalent(talent, opportunities),
    [talent, opportunities],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return matchedOpportunities.filter(({ item: opp }) => {
      if (selectedField !== 'All' && opp.field !== selectedField) return false;
      if (selectedType !== 'All' && opp.type !== selectedType) return false;
      if (remoteFilter === 'remote' && !opp.isRemote) return false;
      if (remoteFilter === 'onsite' && opp.isRemote) return false;
      if (savedOnly && !savedOpportunityIds.includes(opp.id)) return false;
      if (q) {
        const text = `${opp.title} ${opp.organization} ${opp.field} ${opp.type} ${opp.requiredSkills.join(' ')} ${opp.description}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [
    matchedOpportunities,
    search,
    selectedField,
    selectedType,
    remoteFilter,
    savedOnly,
    savedOpportunityIds,
  ]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingOpp) return;
    if (coverNote.trim().length < 15) {
      setApplyError('Please write a short motivation note (at least 15 characters).');
      return;
    }
    onSubmitApplication(applyingOpp, coverNote);
    setApplyingOpp(null);
    setCoverNote('');
    setApplyError('');
  };

  const resetFilters = () => {
    setSearch('');
    setSelectedField('All');
    setSelectedType('All');
    setRemoteFilter('all');
    setSavedOnly(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#0F766E]">
            Experience Directory · Sample Listings
          </p>
          <h1 className="font-display mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
            Opportunities & Placements
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#243B53]">
            Internships, fellowships, returnships, short-term projects, volunteering, remote work,
            and skills-based placements ranked by alignment with your skills.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSavedOnly((v) => !v)}
          className={`inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
            savedOnly
              ? 'border-[#0F766E] bg-[#0F766E] text-white'
              : 'border-slate-300 bg-white text-[#102A43] hover:bg-slate-50'
          }`}
        >
          <Bookmark className="h-4 w-4" aria-hidden="true" />
          <span>Saved ({savedOpportunityIds.length})</span>
        </button>
      </div>

      {/* Verification & Sample Data Notice */}
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-[#243B53] sm:text-sm">
          <strong className="text-[#102A43]">Sample Opportunities Notice:</strong> Preloaded
          opportunities are illustrative examples—not real employer partnerships. External apply
          links appear only when an administrator provides a verified URL. Always verify external
          employers independently before sharing personal information.
        </p>
      </div>

      {/* Search & Filters */}
      <section aria-label="Search and filter opportunities" className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search opportunities"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search role, organization, skill..."
              className="min-h-[44px] w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm text-[#102A43]"
            />
          </div>

          <select
            aria-label="Filter by field"
            value={selectedField}
            onChange={(e) => setSelectedField(e.target.value)}
            className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#102A43]"
          >
            <option value="All">All Fields</option>
            {PROFESSIONAL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by opportunity type"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#102A43]"
          >
            <option value="All">All Opportunity Types</option>
            {OPPORTUNITY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 rounded-lg bg-[#F5F8FA] p-1">
            {(['all', 'remote', 'onsite'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setRemoteFilter(mode)}
                className={`min-h-[36px] flex-1 rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  remoteFilter === mode
                    ? 'bg-white text-[#102A43] shadow-xs'
                    : 'text-slate-600 hover:text-[#102A43]'
                }`}
              >
                {mode === 'all' ? 'All Modes' : mode === 'remote' ? 'Remote' : 'Local / Hybrid'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunity List */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-[#102A43]">
            No opportunities match your filters
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Adjust your search terms or reset filters to browse all sample placements.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 min-h-[44px] rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0D655E]"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {filtered.map(({ item: opp, reasons }) => {
            const isSaved = savedOpportunityIds.includes(opp.id);
            const hasApplied = applications.some((a) => a.opportunityId === opp.id);
            const hasVerifiedUrl = isValidVerifiedHttpUrl(opp.verifiedApplyUrl);

            return (
              <article
                key={opp.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        {opp.field} · {opp.type} · {opp.location}
                      </p>
                      <h2 className="font-display mt-1 text-lg font-bold text-[#102A43]">
                        {opp.title}
                      </h2>
                      <p className="mt-0.5 text-sm font-medium text-[#0F766E]">
                        {opp.organization}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSave(opp)}
                      aria-label={isSaved ? `Unsave ${opp.title}` : `Save ${opp.title}`}
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isSaved
                          ? 'border-[#0F766E]/30 bg-[#0F766E]/10 text-[#0F766E]'
                          : 'border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-[#102A43]'
                      }`}
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 rounded-lg bg-[#F5F8FA] px-3 py-2 text-xs text-[#102A43]">
                    <span className="font-semibold text-[#0F766E]">Match insight: </span>
                    <span>{reasons.slice(0, 2).join(' · ')}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#243B53]">{opp.description}</p>

                  <dl className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
                    <div>
                      <dt className="inline font-semibold text-[#102A43]">Required skills: </dt>
                      <dd className="inline text-slate-600">{opp.requiredSkills.join(' · ')}</dd>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      <span>
                        <strong className="text-[#102A43]">Duration:</strong>{' '}
                        <span className="font-mono-tabular text-slate-600">{opp.duration}</span>
                      </span>
                      <span>
                        <strong className="text-[#102A43]">Deadline:</strong>{' '}
                        <span className="font-mono-tabular text-slate-600">{opp.deadline}</span>
                      </span>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  {hasApplied ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Demo application recorded
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500">
                      {hasVerifiedUrl ? 'Admin-verified external link' : 'In-app demo workflow'}
                    </span>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    {hasVerifiedUrl && (
                      <a
                        href={opp.verifiedApplyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#102A43] hover:bg-slate-50 whitespace-nowrap"
                      >
                        <span>External Application</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setApplyingOpp(opp);
                        setCoverNote('');
                        setApplyError('');
                      }}
                      className="min-h-[40px] rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0D655E] whitespace-nowrap"
                    >
                      {hasApplied ? 'Apply Again (Demo)' : 'Apply'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Demo Application Modal */}
      {applyingOpp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0F766E]">
                  Demonstration Application
                </p>
                <h2 id="apply-modal-title" className="font-display mt-0.5 text-xl font-bold text-[#102A43]">
                  {applyingOpp.title}
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">{applyingOpp.organization}</p>
              </div>
              <button
                type="button"
                onClick={() => setApplyingOpp(null)}
                aria-label="Close application dialog"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="mt-5 space-y-4">
              <div className="rounded-lg bg-[#F5F8FA] p-3 text-xs text-[#243B53]">
                Applying as <strong>{talent.fullName}</strong> · Skills attached:{' '}
                {talent.skills.slice(0, 4).join(', ')}
              </div>

              <div>
                <label htmlFor="coverNote" className="block text-sm font-medium text-[#102A43]">
                  Why are you interested in this placement? *
                </label>
                <textarea
                  id="coverNote"
                  rows={4}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Briefly connect your relevant skills and portfolio projects to this opportunity..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#102A43]"
                />
                {applyError && <p className="mt-1 text-xs text-red-700">{applyError}</p>}
              </div>

              <p className="text-xs text-slate-500">
                This prototype records your application locally in LocalStorage for demonstration
                only.
              </p>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setApplyingOpp(null)}
                  className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#102A43] hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] rounded-lg bg-[#0F766E] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0D655E]"
                >
                  Record Demo Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
