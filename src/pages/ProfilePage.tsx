import React, { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Eye,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { EDUCATION_LEVELS, PROFESSIONAL_CATEGORIES } from '../data/demoData';
import {
  EducationEntry,
  ExperienceEntry,
  PageRoute,
  ProfessionalCategory,
  TalentProfile,
} from '../types';
import { calculateProfileCompletion } from '../utils/matching';

interface ProfilePageProps {
  talent: TalentProfile;
  onSaveProfile: (updated: TalentProfile) => void;
  onNavigate: (route: PageRoute) => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  location?: string;
  yearsExperience?: string;
  skills?: string;
  languages?: string;
  bio?: string;
  portfolioUrl?: string;
  linkedinUrl?: string;
}

function isValidOptionalUrl(value: string): boolean {
  if (!value.trim()) return true;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  talent,
  onSaveProfile,
  onNavigate,
}) => {
  const [mode, setMode] = useState<'edit' | 'view'>('edit');
  const [form, setForm] = useState<TalentProfile>(() => structuredClone(talent));
  const [errors, setErrors] = useState<FormErrors>({});

  const [skillInput, setSkillInput] = useState('');
  const [languageInput, setLanguageInput] = useState('');
  const [interestInput, setInterestInput] = useState('');

  // Inline education & experience draft inputs
  const [eduDraft, setEduDraft] = useState({ degree: '', institution: '', year: '' });
  const [expDraft, setExpDraft] = useState({ role: '', organization: '', period: '', summary: '' });

  const completion = calculateProfileCompletion(form);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid contact email address.';
    }
    if (form.location.trim().length < 2) {
      nextErrors.location = 'Please enter your city or country of residence.';
    }
    if (Number.isNaN(form.yearsExperience) || form.yearsExperience < 0 || form.yearsExperience > 60) {
      nextErrors.yearsExperience = 'Years of experience must be between 0 and 60.';
    }
    if (form.skills.length === 0) {
      nextErrors.skills = 'Please add at least one professional skill for matching.';
    }
    if (form.languages.length === 0) {
      nextErrors.languages = 'Please add at least one working language.';
    }
    if (form.bio.trim().length < 25) {
      nextErrors.bio = 'Please write a short professional biography (at least 25 characters).';
    }
    if (!isValidOptionalUrl(form.portfolioUrl)) {
      nextErrors.portfolioUrl = 'Portfolio URL must start with https:// or http://.';
    }
    if (!isValidOptionalUrl(form.linkedinUrl)) {
      nextErrors.linkedinUrl = 'LinkedIn URL must start with https:// or http://.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSaveProfile(form);
    setMode('view');
  };

  const addTag = (
    field: 'skills' | 'languages' | 'careerInterests',
    value: string,
    clear: () => void,
  ) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    if (!form[field].some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
      setForm((prev) => ({ ...prev, [field]: [...prev[field], trimmed] }));
    }
    clear();
  };

  const removeTag = (field: 'skills' | 'languages' | 'careerInterests', value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((item) => item !== value),
    }));
  };

  const addEducation = () => {
    if (!eduDraft.degree.trim() || !eduDraft.institution.trim()) return;
    const entry: EducationEntry = {
      id: `edu-${Date.now()}`,
      degree: eduDraft.degree.trim(),
      institution: eduDraft.institution.trim(),
      year: eduDraft.year.trim() || 'Completed',
    };
    setForm((prev) => ({ ...prev, education: [...prev.education, entry] }));
    setEduDraft({ degree: '', institution: '', year: '' });
  };

  const addExperience = () => {
    if (!expDraft.role.trim() || !expDraft.organization.trim()) return;
    const entry: ExperienceEntry = {
      id: `exp-${Date.now()}`,
      role: expDraft.role.trim(),
      organization: expDraft.organization.trim(),
      period: expDraft.period.trim() || 'Previous role',
      summary: expDraft.summary.trim(),
    };
    setForm((prev) => ({ ...prev, experience: [...prev.experience, entry] }));
    setExpDraft({ role: '', organization: '', period: '', summary: '' });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#0F766E]">Talent Registration & Profile</p>
          <h1 className="font-display mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
            Your Professional Profile
          </h1>
          <p className="mt-1 text-sm text-[#243B53]">
            Build a skills-focused profile to receive mentor and opportunity recommendations.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 self-start">
          <button
            type="button"
            onClick={() => setMode('edit')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === 'edit' ? 'bg-[#102A43] text-white' : 'text-[#243B53] hover:bg-slate-50'
            }`}
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Profile</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('view')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === 'view' ? 'bg-[#102A43] text-white' : 'text-[#243B53] hover:bg-slate-50'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Profile</span>
          </button>
        </div>
      </div>

      {/* Privacy-by-Design Notice */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#0F766E]/25 bg-white p-4">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
        <div className="text-sm text-[#243B53]">
          <p className="font-semibold text-[#102A43]">Privacy-by-Design Guarantee</p>
          <p className="mt-0.5 leading-relaxed">
            Never upload refugee identity documents, immigration papers, passports, or sensitive
            legal records. Your email is kept private and never displayed publicly on network cards.
            All demonstration data is stored locally in your browser via LocalStorage.
          </p>
        </div>
      </div>

      {/* Completion Strip */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#102A43]">Profile Readiness</p>
            <p className="text-xs text-slate-600">
              {completion.missingItems.length === 0
                ? 'All core professional fields completed.'
                : `Remaining suggested items: ${completion.missingItems.slice(0, 2).join(', ')}`}
            </p>
          </div>
          <span className="font-mono-tabular text-lg font-bold text-[#0F766E]">
            {completion.percentage}%
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
            style={{ width: `${completion.percentage}%` }}
          />
        </div>
      </div>

      {mode === 'view' ? (
        /* Clean Profile Preview View */
        <div className="mt-6 space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {form.field} · {form.location} · {form.yearsExperience} yrs experience
                </p>
                <h2 className="font-display mt-1 text-2xl font-bold text-[#102A43]">
                  {form.fullName}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {form.educationLevel} · Private email on file ({form.email})
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setMode('edit')}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#102A43] hover:bg-slate-50"
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('mentors')}
                  className="min-h-[40px] rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D655E]"
                >
                  View Matched Mentors
                </button>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-5">
              <h3 className="font-display text-sm font-bold text-[#102A43]">Professional Biography</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#243B53]">{form.bio}</p>
            </div>

            <div className="mt-5 grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-3">
              <div>
                <h3 className="font-display text-xs font-bold text-slate-500">Skills</h3>
                <p className="mt-1.5 text-sm text-[#102A43]">{form.skills.join(' · ')}</p>
              </div>
              <div>
                <h3 className="font-display text-xs font-bold text-slate-500">Languages</h3>
                <p className="mt-1.5 text-sm text-[#102A43]">{form.languages.join(' · ')}</p>
              </div>
              <div>
                <h3 className="font-display text-xs font-bold text-slate-500">Career Interests</h3>
                <p className="mt-1.5 text-sm text-[#102A43]">
                  {form.careerInterests.length > 0 ? form.careerInterests.join(' · ') : 'Not specified'}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-5">
              <h3 className="font-display text-sm font-bold text-[#102A43]">Career Goals</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#243B53]">
                {form.careerGoals || 'No career goals added yet.'}
              </p>
            </div>

            {(form.portfolioUrl || form.linkedinUrl) && (
              <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-100 pt-5 text-sm">
                {form.portfolioUrl && (
                  <a
                    href={form.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0F766E] hover:underline"
                  >
                    Portfolio Link
                  </a>
                )}
                {form.linkedinUrl && (
                  <a
                    href={form.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0F766E] hover:underline"
                  >
                    LinkedIn Profile
                  </a>
                )}
              </div>
            )}
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-bold text-[#102A43]">Education</h3>
              {form.education.length === 0 ? (
                <p className="mt-2 text-sm text-slate-500">No education entries added yet.</p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {form.education.map((edu) => (
                    <li key={edu.id} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <p className="text-sm font-semibold text-[#102A43]">{edu.degree}</p>
                      <p className="text-xs text-slate-600">
                        {edu.institution} · {edu.year}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-bold text-[#102A43]">Work Experience</h3>
              {form.experience.length === 0 ? (
                <p className="mt-2 text-sm text-slate-500">No work experience entries added yet.</p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {form.experience.map((exp) => (
                    <li key={exp.id} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <p className="text-sm font-semibold text-[#102A43]">{exp.role}</p>
                      <p className="text-xs text-[#0F766E]">
                        {exp.organization} · {exp.period}
                      </p>
                      {exp.summary && (
                        <p className="mt-1 text-xs leading-relaxed text-[#243B53]">{exp.summary}</p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      ) : (
        /* Registration / Edit Form */
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-[#102A43]">Basic Information</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-[#102A43]">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#102A43]"
                  placeholder="e.g., Amina Al-Mansoor"
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#102A43]">
                  Email Address (Private) *
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#102A43]"
                  placeholder="name@example.org"
                />
                {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-[#102A43]">
                  Country or City of Residence *
                </label>
                <input
                  id="location"
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#102A43]"
                  placeholder="e.g., Manchester, United Kingdom"
                />
                {errors.location && <p className="mt-1 text-xs text-red-700">{errors.location}</p>}
              </div>

              <div>
                <label htmlFor="field" className="block text-sm font-medium text-[#102A43]">
                  Professional Field *
                </label>
                <select
                  id="field"
                  value={form.field}
                  onChange={(e) =>
                    setForm({ ...form, field: e.target.value as ProfessionalCategory })
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#102A43]"
                >
                  {PROFESSIONAL_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="educationLevel" className="block text-sm font-medium text-[#102A43]">
                  Highest Education Level
                </label>
                <select
                  id="educationLevel"
                  value={form.educationLevel}
                  onChange={(e) => setForm({ ...form, educationLevel: e.target.value })}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#102A43]"
                >
                  {EDUCATION_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="yearsExperience" className="block text-sm font-medium text-[#102A43]">
                  Years of Experience *
                </label>
                <input
                  id="yearsExperience"
                  type="number"
                  min={0}
                  max={60}
                  value={form.yearsExperience}
                  onChange={(e) =>
                    setForm({ ...form, yearsExperience: Number(e.target.value) })
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#102A43]"
                />
                {errors.yearsExperience && (
                  <p className="mt-1 text-xs text-red-700">{errors.yearsExperience}</p>
                )}
              </div>
            </div>
          </section>

          {/* Skills, Languages & Interests */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-[#102A43]">
              Skills, Languages & Career Interests
            </h2>

            {/* Skills */}
            <div>
              <label htmlFor="skillInput" className="block text-sm font-medium text-[#102A43]">
                Professional Skills *
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="skillInput"
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTag('skills', skillInput, () => setSkillInput(''));
                    }
                  }}
                  placeholder="Add a skill (e.g., SQL, AutoCAD, Financial Modeling)"
                  className="min-h-[44px] flex-1 rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#102A43]"
                />
                <button
                  type="button"
                  onClick={() => addTag('skills', skillInput, () => setSkillInput(''))}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[#102A43] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E3A5F] whitespace-nowrap"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>
              {errors.skills && <p className="mt-1 text-xs text-red-700">{errors.skills}</p>}
              <div className="mt-2.5 flex flex-wrap gap-2">
                {form.skills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => removeTag('skills', skill)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-[#F5F8FA] px-3 py-1 text-xs font-medium text-[#102A43] hover:border-red-300 hover:bg-red-50"
                    title="Click to remove"
                  >
                    <span>{skill}</span>
                    <span aria-hidden="true" className="text-slate-500">×</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <label htmlFor="languageInput" className="block text-sm font-medium text-[#102A43]">
                Languages *
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="languageInput"
                  type="text"
                  value={languageInput}
                  onChange={(e) => setLanguageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTag('languages', languageInput, () => setLanguageInput(''));
                    }
                  }}
                  placeholder="Add a language (e.g., Arabic, English, French)"
                  className="min-h-[44px] flex-1 rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#102A43]"
                />
                <button
                  type="button"
                  onClick={() => addTag('languages', languageInput, () => setLanguageInput(''))}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[#102A43] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E3A5F] whitespace-nowrap"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>
              {errors.languages && <p className="mt-1 text-xs text-red-700">{errors.languages}</p>}
              <div className="mt-2.5 flex flex-wrap gap-2">
                {form.languages.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => removeTag('languages', lang)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-[#F5F8FA] px-3 py-1 text-xs font-medium text-[#102A43] hover:border-red-300 hover:bg-red-50"
                  >
                    <span>{lang}</span>
                    <span aria-hidden="true" className="text-slate-500">×</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Career Interests */}
            <div>
              <label htmlFor="interestInput" className="block text-sm font-medium text-[#102A43]">
                Career Interests
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="interestInput"
                  type="text"
                  value={interestInput}
                  onChange={(e) => setInterestInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTag('careerInterests', interestInput, () => setInterestInput(''));
                    }
                  }}
                  placeholder="e.g., Civic Tech, Returnships, Climate Engineering"
                  className="min-h-[44px] flex-1 rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#102A43]"
                />
                <button
                  type="button"
                  onClick={() =>
                    addTag('careerInterests', interestInput, () => setInterestInput(''))
                  }
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[#102A43] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E3A5F] whitespace-nowrap"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {form.careerInterests.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => removeTag('careerInterests', interest)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-[#F5F8FA] px-3 py-1 text-xs font-medium text-[#102A43] hover:border-red-300 hover:bg-red-50"
                  >
                    <span>{interest}</span>
                    <span aria-hidden="true" className="text-slate-500">×</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Bio, Goals & Links */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#102A43]">
              Biography, Goals & Portfolio Links
            </h2>

            <div>
              <label htmlFor="bio" className="block text-sm font-medium text-[#102A43]">
                Short Professional Biography *
              </label>
              <textarea
                id="bio"
                rows={4}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#102A43]"
                placeholder="Summarize your background, technical strengths, and experience..."
              />
              {errors.bio && <p className="mt-1 text-xs text-red-700">{errors.bio}</p>}
            </div>

            <div>
              <label htmlFor="careerGoals" className="block text-sm font-medium text-[#102A43]">
                Career Goals
              </label>
              <textarea
                id="careerGoals"
                rows={3}
                value={form.careerGoals}
                onChange={(e) => setForm({ ...form, careerGoals: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#102A43]"
                placeholder="What local experience, mentorship focus, or next role are you working toward?"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="portfolioUrl" className="block text-sm font-medium text-[#102A43]">
                  Portfolio URL
                </label>
                <input
                  id="portfolioUrl"
                  type="url"
                  value={form.portfolioUrl}
                  onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                  placeholder="https://..."
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#102A43]"
                />
                {errors.portfolioUrl && (
                  <p className="mt-1 text-xs text-red-700">{errors.portfolioUrl}</p>
                )}
              </div>
              <div>
                <label htmlFor="linkedinUrl" className="block text-sm font-medium text-[#102A43]">
                  LinkedIn URL (Optional)
                </label>
                <input
                  id="linkedinUrl"
                  type="url"
                  value={form.linkedinUrl}
                  onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/..."
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#102A43]"
                />
                {errors.linkedinUrl && (
                  <p className="mt-1 text-xs text-red-700">{errors.linkedinUrl}</p>
                )}
              </div>
            </div>
          </section>

          {/* Education & Experience Additions */}
          <div className="grid gap-6 md:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="font-display text-base font-bold text-[#102A43]">Education History</h2>
              <ul className="mt-3 space-y-2.5">
                {form.education.map((edu) => (
                  <li
                    key={edu.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-[#F5F8FA] p-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#102A43]">{edu.degree}</p>
                      <p className="text-xs text-slate-600">
                        {edu.institution} · {edu.year}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          education: prev.education.filter((e) => e.id !== edu.id),
                        }))
                      }
                      aria-label={`Remove ${edu.degree}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-slate-500 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                <input
                  type="text"
                  value={eduDraft.degree}
                  onChange={(e) => setEduDraft({ ...eduDraft, degree: e.target.value })}
                  placeholder="Degree or credential"
                  className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={eduDraft.institution}
                    onChange={(e) => setEduDraft({ ...eduDraft, institution: e.target.value })}
                    placeholder="Institution"
                    className="col-span-2 min-h-[40px] rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                  <input
                    type="text"
                    value={eduDraft.year}
                    onChange={(e) => setEduDraft({ ...eduDraft, year: e.target.value })}
                    placeholder="Year"
                    className="min-h-[40px] rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={addEducation}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#102A43] hover:bg-slate-50"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Education</span>
                </button>
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="font-display text-base font-bold text-[#102A43]">Work Experience</h2>
              <ul className="mt-3 space-y-2.5">
                {form.experience.map((exp) => (
                  <li
                    key={exp.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-[#F5F8FA] p-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#102A43]">{exp.role}</p>
                      <p className="text-xs text-[#0F766E]">
                        {exp.organization} · {exp.period}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          experience: prev.experience.filter((x) => x.id !== exp.id),
                        }))
                      }
                      aria-label={`Remove ${exp.role}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-slate-500 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                <input
                  type="text"
                  value={expDraft.role}
                  onChange={(e) => setExpDraft({ ...expDraft, role: e.target.value })}
                  placeholder="Role title"
                  className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={expDraft.organization}
                    onChange={(e) => setExpDraft({ ...expDraft, organization: e.target.value })}
                    placeholder="Organization"
                    className="col-span-2 min-h-[40px] rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                  <input
                    type="text"
                    value={expDraft.period}
                    onChange={(e) => setExpDraft({ ...expDraft, period: e.target.value })}
                    placeholder="2021–2024"
                    className="min-h-[40px] rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <input
                  type="text"
                  value={expDraft.summary}
                  onChange={(e) => setExpDraft({ ...expDraft, summary: e.target.value })}
                  placeholder="Key responsibilities or outcome"
                  className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
                <button
                  type="button"
                  onClick={addExperience}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#102A43] hover:bg-slate-50"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Experience</span>
                </button>
              </div>
            </section>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setForm(structuredClone(talent))}
              className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-slate-50"
            >
              Revert Unsaved Changes
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F766E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D655E]"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Save Profile</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
