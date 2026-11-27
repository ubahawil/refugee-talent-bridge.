import React, { useState } from 'react';
import {
  Award,
  Edit3,
  ExternalLink,
  Eye,
  FolderPlus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { ConfirmModal } from '../components/ConfirmModal';
import { PROFESSIONAL_CATEGORIES } from '../data/demoData';
import {
  CertificateEntry,
  PageRoute,
  PortfolioProject,
  ProfessionalCategory,
  TalentProfile,
} from '../types';

interface PortfolioPageProps {
  talent: TalentProfile;
  onSaveProject: (project: Omit<PortfolioProject, 'id'> & { id?: string }) => void;
  onDeleteProject: (id: string) => void;
  onUpdateProfile: (updated: TalentProfile) => void;
  onNavigate: (route: PageRoute) => void;
}

const EMPTY_PROJECT: Omit<PortfolioProject, 'id'> = {
  title: '',
  role: '',
  category: 'Technology',
  summary: '',
  skillsUsed: [],
  outcome: '',
  projectUrl: '',
};

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  talent,
  onSaveProject,
  onDeleteProject,
  onUpdateProfile,
  onNavigate,
}) => {
  const [viewMode, setViewMode] = useState<'manage' | 'preview'>('manage');
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [draft, setDraft] = useState<Omit<PortfolioProject, 'id'>>(EMPTY_PROJECT);
  const [skillDraft, setSkillDraft] = useState('');
  const [projectError, setProjectError] = useState('');

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [certDraft, setCertDraft] = useState({ name: '', issuer: '', year: '' });

  const openNewProject = () => {
    setEditingId(undefined);
    setDraft({ ...EMPTY_PROJECT, category: talent.field });
    setSkillDraft('');
    setProjectError('');
    setProjectModalOpen(true);
  };

  const openEditProject = (proj: PortfolioProject) => {
    setEditingId(proj.id);
    setDraft({
      title: proj.title,
      role: proj.role,
      category: proj.category,
      summary: proj.summary,
      skillsUsed: [...proj.skillsUsed],
      outcome: proj.outcome,
      projectUrl: proj.projectUrl ?? '',
    });
    setSkillDraft('');
    setProjectError('');
    setProjectModalOpen(true);
  };

  const addSkillToProject = () => {
    const trimmed = skillDraft.trim();
    if (!trimmed) return;
    if (!draft.skillsUsed.includes(trimmed)) {
      setDraft((prev) => ({ ...prev, skillsUsed: [...prev.skillsUsed, trimmed] }));
    }
    setSkillDraft('');
  };

  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.title.trim().length < 3) {
      setProjectError('Please enter a project title (at least 3 characters).');
      return;
    }
    if (draft.summary.trim().length < 15) {
      setProjectError('Please provide a project summary (at least 15 characters).');
      return;
    }
    if (draft.projectUrl?.trim()) {
      try {
        const u = new URL(draft.projectUrl.trim());
        if (u.protocol !== 'https:' && u.protocol !== 'http:') {
          setProjectError('Project link must begin with https:// or http://.');
          return;
        }
      } catch {
        setProjectError('Please enter a valid project URL starting with https:// or http://.');
        return;
      }
    }

    onSaveProject({
      ...draft,
      id: editingId,
      title: draft.title.trim(),
      role: draft.role.trim() || 'Contributor',
      summary: draft.summary.trim(),
      outcome: draft.outcome.trim(),
      projectUrl: draft.projectUrl?.trim() || undefined,
    });
    setProjectModalOpen(false);
  };

  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certDraft.name.trim() || !certDraft.issuer.trim()) return;
    const nextCert: CertificateEntry = {
      id: `cert-${Date.now()}`,
      name: certDraft.name.trim(),
      issuer: certDraft.issuer.trim(),
      year: certDraft.year.trim() || 'Completed',
    };
    onUpdateProfile({
      ...talent,
      certificates: [nextCert, ...talent.certificates],
    });
    setCertDraft({ name: '', issuer: '', year: '' });
  };

  const handleDeleteCertificate = (certId: string) => {
    onUpdateProfile({
      ...talent,
      certificates: talent.certificates.filter((c) => c.id !== certId),
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#0F766E]">Portfolio Builder & Preview</p>
          <h1 className="font-display mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
            Professional Portfolio
          </h1>
          <p className="mt-1 text-sm text-[#243B53]">
            Showcase applied projects, certificates, and skills so mentors and hiring partners can
            evaluate your capabilities directly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setViewMode('manage')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                viewMode === 'manage'
                  ? 'bg-[#102A43] text-white'
                  : 'text-[#243B53] hover:bg-slate-50'
              }`}
            >
              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Manage Portfolio</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                viewMode === 'preview'
                  ? 'bg-[#102A43] text-white'
                  : 'text-[#243B53] hover:bg-slate-50'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Profile Preview</span>
            </button>
          </div>

          <button
            type="button"
            onClick={openNewProject}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D655E] whitespace-nowrap"
          >
            <FolderPlus className="h-4 w-4" aria-hidden="true" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {viewMode === 'preview' ? (
        /* Clean Mentor/Employer Portfolio Preview */
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          <header className="border-b border-slate-200 pb-6">
            <p className="text-xs font-semibold text-[#0F766E]">
              {talent.field} · {talent.location} · {talent.yearsExperience} yrs experience
            </p>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#102A43]">
              {talent.fullName}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#243B53]">{talent.bio}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#0F766E]">
              {talent.portfolioUrl && (
                <a
                  href={talent.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <span>External Portfolio</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {talent.linkedinUrl && (
                <a
                  href={talent.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </header>

          <div className="mt-6 grid gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-1">
              <section>
                <h3 className="font-display text-sm font-bold text-[#102A43]">Core Skills</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#243B53]">
                  {talent.skills.join(' · ')}
                </p>
              </section>
              <section>
                <h3 className="font-display text-sm font-bold text-[#102A43]">Languages</h3>
                <p className="mt-1.5 text-sm text-[#243B53]">{talent.languages.join(' · ')}</p>
              </section>
              <section>
                <h3 className="font-display text-sm font-bold text-[#102A43]">Career Goals</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#243B53]">
                  {talent.careerGoals}
                </p>
              </section>
              <section>
                <h3 className="font-display text-sm font-bold text-[#102A43]">Education</h3>
                <ul className="mt-2 space-y-2 text-sm">
                  {talent.education.map((e) => (
                    <li key={e.id}>
                      <p className="font-medium text-[#102A43]">{e.degree}</p>
                      <p className="text-xs text-slate-500">
                        {e.institution} · {e.year}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="space-y-6 lg:col-span-2">
              <section>
                <h3 className="font-display text-base font-bold text-[#102A43]">
                  Selected Projects ({talent.projects.length})
                </h3>
                <div className="mt-3 space-y-4">
                  {talent.projects.map((p) => (
                    <div key={p.id} className="rounded-xl border border-slate-200 bg-[#F5F8FA] p-4">
                      <p className="text-xs font-medium text-slate-500">
                        {p.category} · {p.role}
                      </p>
                      <h4 className="font-display mt-0.5 text-base font-bold text-[#102A43]">
                        {p.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#243B53]">{p.summary}</p>
                      {p.outcome && (
                        <p className="mt-2 text-xs font-semibold text-[#0F766E]">
                          Outcome: {p.outcome}
                        </p>
                      )}
                      {p.skillsUsed.length > 0 && (
                        <p className="mt-2 text-xs text-slate-600">
                          Tools & skills: {p.skillsUsed.join(' · ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="font-display text-base font-bold text-[#102A43]">
                  Work Experience & Certificates
                </h3>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-3">
                    {talent.experience.map((exp) => (
                      <div key={exp.id} className="border-b border-slate-100 pb-2">
                        <p className="text-sm font-semibold text-[#102A43]">{exp.role}</p>
                        <p className="text-xs text-[#0F766E]">
                          {exp.organization} · {exp.period}
                        </p>
                        <p className="mt-1 text-xs text-[#243B53]">{exp.summary}</p>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2.5">
                    {talent.certificates.map((cert) => (
                      <div key={cert.id} className="border-b border-slate-100 pb-2">
                        <p className="text-sm font-semibold text-[#102A43]">{cert.name}</p>
                        <p className="text-xs text-slate-500">
                          {cert.issuer} · {cert.year}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      ) : (
        /* Portfolio Management View */
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Projects Column */}
          <section className="space-y-4 lg:col-span-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#102A43]">
                Portfolio Projects ({talent.projects.length})
              </h2>
            </div>

            {talent.projects.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                <p className="font-display text-base font-bold text-[#102A43]">
                  No portfolio projects yet
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Add case studies, academic work, volunteer builds, or local project sprints.
                </p>
                <button
                  type="button"
                  onClick={openNewProject}
                  className="mt-4 min-h-[42px] rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D655E]"
                >
                  Add First Project
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {talent.projects.map((proj) => (
                  <article
                    key={proj.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          {proj.category} · {proj.role}
                        </p>
                        <h3 className="font-display mt-1 text-lg font-bold text-[#102A43]">
                          {proj.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditProject(proj)}
                          aria-label={`Edit ${proj.title}`}
                          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-[#102A43]"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(proj.id)}
                          aria-label={`Delete ${proj.title}`}
                          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#243B53]">{proj.summary}</p>
                    {proj.outcome && (
                      <p className="mt-2 text-xs font-semibold text-[#0F766E]">
                        Outcome: {proj.outcome}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                      <span>
                        Skills: {proj.skillsUsed.length > 0 ? proj.skillsUsed.join(' · ') : 'None listed'}
                      </span>
                      {proj.projectUrl && (
                        <a
                          href={proj.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline"
                        >
                          <span>View Link</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Summary & Certificates Column */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[#102A43]">About & Goals</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('profile')}
                  className="text-xs font-semibold text-[#0F766E] hover:underline"
                >
                  Edit in Profile
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#243B53]">{talent.bio}</p>
              <div className="mt-3 border-t border-slate-100 pt-3">
                <p className="text-xs font-semibold text-[#102A43]">Career Goals</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {talent.careerGoals || 'No career goals recorded.'}
                </p>
              </div>
              <div className="mt-3 border-t border-slate-100 pt-3">
                <p className="text-xs font-semibold text-[#102A43]">Core Skills</p>
                <p className="mt-1 text-xs text-slate-600">{talent.skills.join(' · ')}</p>
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-[#102A43]">
                  Certificates ({talent.certificates.length})
                </h2>
              </div>

              <ul className="mt-3 space-y-2.5">
                {talent.certificates.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex items-start justify-between gap-2 rounded-lg border border-slate-200 bg-[#F5F8FA] p-3"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#102A43]">{cert.name}</p>
                      <p className="text-xs text-slate-500">
                        {cert.issuer} · {cert.year}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteCertificate(cert.id)}
                      aria-label={`Remove ${cert.name}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-slate-500 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleAddCertificate} className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                <input
                  type="text"
                  value={certDraft.name}
                  onChange={(e) => setCertDraft({ ...certDraft, name: e.target.value })}
                  placeholder="Certificate name"
                  className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={certDraft.issuer}
                    onChange={(e) => setCertDraft({ ...certDraft, issuer: e.target.value })}
                    placeholder="Issuer"
                    className="col-span-2 min-h-[40px] rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    value={certDraft.year}
                    onChange={(e) => setCertDraft({ ...certDraft, year: e.target.value })}
                    placeholder="Year"
                    className="min-h-[40px] rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#102A43] hover:bg-slate-50"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Certificate</span>
                </button>
              </form>
            </section>
          </aside>
        </div>
      )}

      {/* Project Create/Edit Modal */}
      {projectModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h2 id="project-modal-title" className="font-display text-xl font-bold text-[#102A43]">
                {editingId ? 'Edit Portfolio Project' : 'Add Portfolio Project'}
              </h2>
              <button
                type="button"
                onClick={() => setProjectModalOpen(false)}
                aria-label="Close project modal"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleProjectSubmit} className="mt-4 space-y-4">
              <div>
                <label htmlFor="projTitle" className="block text-sm font-medium text-[#102A43]">
                  Project Title *
                </label>
                <input
                  id="projTitle"
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="projRole" className="block text-sm font-medium text-[#102A43]">
                    Your Role
                  </label>
                  <input
                    id="projRole"
                    type="text"
                    value={draft.role}
                    onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                    placeholder="e.g., Data Analyst"
                    className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="projCat" className="block text-sm font-medium text-[#102A43]">
                    Category
                  </label>
                  <select
                    id="projCat"
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({ ...draft, category: e.target.value as ProfessionalCategory })
                    }
                    className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    {PROFESSIONAL_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="projSummary" className="block text-sm font-medium text-[#102A43]">
                  Project Summary *
                </label>
                <textarea
                  id="projSummary"
                  rows={3}
                  value={draft.summary}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label htmlFor="projOutcome" className="block text-sm font-medium text-[#102A43]">
                  Measurable Outcome
                </label>
                <input
                  id="projOutcome"
                  type="text"
                  value={draft.outcome}
                  onChange={(e) => setDraft({ ...draft, outcome: e.target.value })}
                  placeholder="e.g., Reduced manual reporting time by 40%"
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label htmlFor="projSkills" className="block text-sm font-medium text-[#102A43]">
                  Skills & Tools Used
                </label>
                <div className="mt-1 flex gap-2">
                  <input
                    id="projSkills"
                    type="text"
                    value={skillDraft}
                    onChange={(e) => setSkillDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addSkillToProject();
                      }
                    }}
                    placeholder="Add skill"
                    className="min-h-[40px] flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                  <button
                    type="button"
                    onClick={addSkillToProject}
                    className="min-h-[40px] rounded-lg bg-[#102A43] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Add
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {draft.skillsUsed.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          skillsUsed: prev.skillsUsed.filter((item) => item !== s),
                        }))
                      }
                      className="rounded border border-slate-300 bg-[#F5F8FA] px-2.5 py-1 text-xs text-[#102A43] hover:bg-red-50"
                    >
                      {s} ×
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="projUrl" className="block text-sm font-medium text-[#102A43]">
                  Project Link (Optional)
                </label>
                <input
                  id="projUrl"
                  type="url"
                  value={draft.projectUrl}
                  onChange={(e) => setDraft({ ...draft, projectUrl: e.target.value })}
                  placeholder="https://..."
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              {projectError && <p className="text-xs font-medium text-red-700">{projectError}</p>}

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setProjectModalOpen(false)}
                  className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#102A43]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] rounded-lg bg-[#0F766E] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0D655E]"
                >
                  {editingId ? 'Save Changes' : 'Add Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(confirmDeleteId)}
        title="Delete Portfolio Project?"
        description="This removes the selected project from your demonstration portfolio stored in this browser."
        confirmLabel="Delete Project"
        onCancel={() => setConfirmDeleteId(null)}
        onConfirm={() => {
          if (confirmDeleteId) {
            onDeleteProject(confirmDeleteId);
          }
          setConfirmDeleteId(null);
        }}
      />
    </div>
  );
};
