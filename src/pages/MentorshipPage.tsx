import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Info,
  Search,
  Send,
  X,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { PROFESSIONAL_CATEGORIES } from '../data/demoData';
import {
  MentorProfile,
  MentorshipRequest,
  PageRoute,
  TalentProfile,
} from '../types';
import { matchMentorsToTalent } from '../utils/matching';

interface MentorshipPageProps {
  talent: TalentProfile;
  mentors: MentorProfile[];
  requests: MentorshipRequest[];
  onSubmitRequest: (
    mentor: MentorProfile,
    payload: { careerGoal: string; preferredFocus: string; message: string },
  ) => void;
  onNavigate: (route: PageRoute) => void;
}

export const MentorshipPage: React.FC<MentorshipPageProps> = ({
  talent,
  mentors,
  requests,
  onSubmitRequest,
  onNavigate,
}) => {
  const [search, setSearch] = useState('');
  const [selectedField, setSelectedField] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<string>('All');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [minExp, setMinExp] = useState<number>(0);

  const [activeMentor, setActiveMentor] = useState<MentorProfile | null>(null);
  const [careerGoal, setCareerGoal] = useState('');
  const [preferredFocus, setPreferredFocus] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const allSkills = useMemo(() => {
    const set = new Set<string>();
    mentors.forEach((m) => m.skills.forEach((s) => set.add(s)));
    return Array.from(set).sort();
  }, [mentors]);

  const allLanguages = useMemo(() => {
    const set = new Set<string>();
    mentors.forEach((m) => m.languages.forEach((l) => set.add(l)));
    return Array.from(set).sort();
  }, [mentors]);

  const matchedMentors = useMemo(() => matchMentorsToTalent(talent, mentors), [talent, mentors]);

  const filteredMentors = useMemo(() => {
    const q = search.trim().toLowerCase();
    return matchedMentors.filter(({ item: m }) => {
      if (selectedField !== 'All' && m.field !== selectedField) return false;
      if (selectedSkill !== 'All' && !m.skills.includes(selectedSkill)) return false;
      if (selectedLanguage !== 'All' && !m.languages.includes(selectedLanguage)) return false;
      if (m.experienceYears < minExp) return false;
      if (q) {
        const haystack = `${m.name} ${m.role} ${m.organization} ${m.field} ${m.skills.join(' ')} ${m.bio}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [matchedMentors, search, selectedField, selectedSkill, selectedLanguage, minExp]);

  const openRequestModal = (mentor: MentorProfile) => {
    setActiveMentor(mentor);
    setCareerGoal(talent.careerGoals || '');
    setPreferredFocus(mentor.mentoringAreas[0] || 'Portfolio review');
    setMessage('');
    setFormError('');
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMentor) return;
    if (careerGoal.trim().length < 15) {
      setFormError('Please describe your career goal (at least 15 characters).');
      return;
    }
    if (message.trim().length < 15) {
      setFormError('Please write a brief introduction or question for your mentorship request.');
      return;
    }
    onSubmitRequest(activeMentor, { careerGoal, preferredFocus, message });
    setActiveMentor(null);
  };

  const resetFilters = () => {
    setSearch('');
    setSelectedField('All');
    setSelectedSkill('All');
    setSelectedLanguage('All');
    setMinExp(0);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#0F766E]">
            Mentorship Matching · Demonstration Profiles
          </p>
          <h1 className="font-display mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
            Find a Professional Mentor
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#243B53]">
            Sorted by transparent overlap with your skills, field, languages, and career goals—never
            using nationality or sensitive personal data.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="min-h-[40px] self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#102A43] hover:bg-slate-50 whitespace-nowrap"
        >
          My Requests ({requests.length})
        </button>
      </div>

      {/* Honest Demo Notice */}
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-[#243B53] sm:text-sm">
          <strong className="text-[#102A43]">Demonstration Notice:</strong> All mentor profiles
          below are sample demonstration entries. Submitting a mentorship request saves it to your
          browser&apos;s LocalStorage so you can test the workflow—no real external email or live
          mentor notification is transmitted.
        </p>
      </div>

      {/* Filters */}
      <section aria-label="Filter mentors" className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <label htmlFor="mentor-search" className="sr-only">
              Search mentors
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="mentor-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, role, skill, or bio..."
                className="min-h-[44px] w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm text-[#102A43]"
              />
            </div>
          </div>

          <select
            aria-label="Filter by professional field"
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
            aria-label="Filter by skill"
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#102A43]"
          >
            <option value="All">All Skills</option>
            {allSkills.map((skill) => (
              <option key={skill} value={skill}>
                {skill}
              </option>
            ))}
          </select>

          <div className="grid grid-cols-2 gap-2">
            <select
              aria-label="Filter by language"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-[#102A43]"
            >
              <option value="All">Any Language</option>
              {allLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by minimum experience"
              value={minExp}
              onChange={(e) => setMinExp(Number(e.target.value))}
              className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-[#102A43]"
            >
              <option value={0}>Any Exp</option>
              <option value={5}>5+ yrs</option>
              <option value={10}>10+ yrs</option>
            </select>
          </div>
        </div>
      </section>

      {/* Mentor Cards */}
      {filteredMentors.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-[#102A43]">No matching mentors found</p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing one or more filters to view all demonstration mentor profiles.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 min-h-[44px] rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0D655E]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredMentors.map(({ item: mentor, reasons }) => {
            const alreadyRequested = requests.some((r) => r.mentorId === mentor.id);
            return (
              <article
                key={mentor.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <ResilientImage
                      src={mentor.avatarUrl}
                      alt={`Portrait of ${mentor.name}`}
                      fallbackTitle={mentor.name}
                      className="h-14 w-14 shrink-0 rounded-xl border border-slate-200 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-500">
                        {mentor.field} · {mentor.experienceYears} yrs experience
                      </p>
                      <h2 className="font-display mt-0.5 truncate text-lg font-bold text-[#102A43]">
                        {mentor.name}
                      </h2>
                      <p className="truncate text-xs font-medium text-[#0F766E]">
                        {mentor.role} · {mentor.organization}
                      </p>
                    </div>
                  </div>

                  {/* Transparent Match Explanation */}
                  <div className="mt-4 rounded-lg bg-[#F5F8FA] px-3 py-2.5 text-xs text-[#102A43]">
                    <span className="font-semibold text-[#0F766E]">Why matched: </span>
                    <span>{reasons.slice(0, 2).join(' · ')}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#243B53]">{mentor.bio}</p>

                  <dl className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
                    <div>
                      <dt className="inline font-semibold text-[#102A43]">Skills: </dt>
                      <dd className="inline text-slate-600">{mentor.skills.join(' · ')}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[#102A43]">Mentoring areas: </dt>
                      <dd className="inline text-slate-600">{mentor.mentoringAreas.join(' · ')}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[#102A43]">Languages: </dt>
                      <dd className="inline text-slate-600">{mentor.languages.join(', ')}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[#102A43]">Availability: </dt>
                      <dd className="inline text-slate-600">{mentor.availability}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  {alreadyRequested ? (
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Demo request saved
                      </span>
                      <button
                        type="button"
                        onClick={() => openRequestModal(mentor)}
                        className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#102A43] hover:bg-slate-50"
                      >
                        Send Another
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openRequestModal(mentor)}
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0D655E]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Request Mentorship</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Mentorship Request Modal */}
      {activeMentor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="request-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0F766E]">Demonstration Request Form</p>
                <h2 id="request-modal-title" className="font-display mt-0.5 text-xl font-bold text-[#102A43]">
                  Request Mentorship from {activeMentor.name}
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  {activeMentor.role} · {activeMentor.organization}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveMentor(null)}
                aria-label="Close mentorship request dialog"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleRequestSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="preferredFocus" className="block text-sm font-medium text-[#102A43]">
                  Preferred Mentoring Focus
                </label>
                <select
                  id="preferredFocus"
                  value={preferredFocus}
                  onChange={(e) => setPreferredFocus(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#102A43]"
                >
                  {activeMentor.mentoringAreas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                  <option value="General career transition advice">
                    General career transition advice
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="careerGoal" className="block text-sm font-medium text-[#102A43]">
                  Your Career Goal *
                </label>
                <textarea
                  id="careerGoal"
                  rows={2}
                  value={careerGoal}
                  onChange={(e) => setCareerGoal(e.target.value)}
                  placeholder="Describe the role or local experience milestone you are aiming for..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#102A43]"
                />
              </div>

              <div>
                <label htmlFor="requestMessage" className="block text-sm font-medium text-[#102A43]">
                  Short Note for Your Request *
                </label>
                <textarea
                  id="requestMessage"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what you would like to review in your first session..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#102A43]"
                />
              </div>

              {formError && <p className="text-xs font-medium text-red-700">{formError}</p>}

              <p className="rounded-lg bg-[#F5F8FA] p-3 text-xs text-slate-600">
                Note: Submitting saves this request to LocalStorage for demonstration only. It does
                not transmit messages to a real mentor.
              </p>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setActiveMentor(null)}
                  className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#102A43] hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] rounded-lg bg-[#0F766E] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0D655E]"
                >
                  Submit Demo Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
