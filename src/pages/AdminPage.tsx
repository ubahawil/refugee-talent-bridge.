import React, { useState } from 'react';
import {
  AlertCircle,
  Edit3,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { ConfirmModal } from '../components/ConfirmModal';
import { OPPORTUNITY_TYPES, PROFESSIONAL_CATEGORIES } from '../data/demoData';
import {
  BridgeState,
  MentorProfile,
  MentorshipRequest,
  Opportunity,
  OpportunityType,
  ProfessionalCategory,
} from '../types';
import { isValidVerifiedHttpUrl } from '../utils/matching';

interface AdminPageProps {
  state: BridgeState;
  onUpsertOpportunity: (opp: Omit<Opportunity, 'id' | 'isDemo'> & { id?: string }) => void;
  onDeleteOpportunity: (id: string) => void;
  onUpsertMentor: (mentor: Omit<MentorProfile, 'id' | 'isDemo'> & { id?: string }) => void;
  onDeleteMentor: (id: string) => void;
  onUpdateRequestStatus: (id: string, status: MentorshipRequest['status']) => void;
  onResetDemoData: () => void;
}

type AdminTab = 'opportunities' | 'mentors' | 'talents' | 'requests';

function maskEmail(email: string): string {
  const parts = email.split('@');
  if (parts.length !== 2) return 'Private on file';
  const local = parts[0];
  const masked = local.length <= 2 ? `${local[0] ?? '*'}***` : `${local.slice(0, 2)}***`;
  return `${masked}@${parts[1]}`;
}

export const AdminPage: React.FC<AdminPageProps> = ({
  state,
  onUpsertOpportunity,
  onDeleteOpportunity,
  onUpsertMentor,
  onDeleteMentor,
  onUpdateRequestStatus,
  onResetDemoData,
}) => {
  const [tab, setTab] = useState<AdminTab>('opportunities');
  const [confirmReset, setConfirmReset] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: 'opportunity' | 'mentor';
    id: string;
    label: string;
  } | null>(null);

  // Opportunity modal state
  const [oppModalOpen, setOppModalOpen] = useState(false);
  const [editingOppId, setEditingOppId] = useState<string | undefined>(undefined);
  const [oppForm, setOppForm] = useState({
    title: '',
    organization: '',
    field: 'Technology' as ProfessionalCategory,
    type: 'Internship' as OpportunityType,
    location: 'Remote',
    isRemote: true,
    requiredSkillsText: '',
    description: '',
    duration: '',
    deadline: '2027-01-31',
    verifiedApplyUrl: '',
  });
  const [oppError, setOppError] = useState('');

  // Mentor modal state
  const [mentorModalOpen, setMentorModalOpen] = useState(false);
  const [editingMentorId, setEditingMentorId] = useState<string | undefined>(undefined);
  const [mentorForm, setMentorForm] = useState({
    name: '',
    role: '',
    organization: '',
    field: 'Technology' as ProfessionalCategory,
    experienceYears: 8,
    skillsText: '',
    languagesText: 'English',
    bio: '',
    mentoringAreasText: 'Portfolio reviews, Interview preparation',
    availability: '2 sessions / month · Online',
  });
  const [mentorError, setMentorError] = useState('');

  const openNewOpp = () => {
    setEditingOppId(undefined);
    setOppForm({
      title: '',
      organization: '',
      field: 'Technology',
      type: 'Internship',
      location: 'Remote',
      isRemote: true,
      requiredSkillsText: '',
      description: '',
      duration: '8 Weeks · Sample',
      deadline: '2027-01-31',
      verifiedApplyUrl: '',
    });
    setOppError('');
    setOppModalOpen(true);
  };

  const openEditOpp = (opp: Opportunity) => {
    setEditingOppId(opp.id);
    setOppForm({
      title: opp.title,
      organization: opp.organization,
      field: opp.field,
      type: opp.type,
      location: opp.location,
      isRemote: opp.isRemote,
      requiredSkillsText: opp.requiredSkills.join(', '),
      description: opp.description,
      duration: opp.duration,
      deadline: opp.deadline,
      verifiedApplyUrl: opp.verifiedApplyUrl ?? '',
    });
    setOppError('');
    setOppModalOpen(true);
  };

  const handleOppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (oppForm.title.trim().length < 3 || oppForm.organization.trim().length < 2) {
      setOppError('Please enter both an opportunity title and organization.');
      return;
    }
    if (oppForm.description.trim().length < 15) {
      setOppError('Please provide a clear description (at least 15 characters).');
      return;
    }
    if (oppForm.verifiedApplyUrl.trim() && !isValidVerifiedHttpUrl(oppForm.verifiedApplyUrl)) {
      setOppError('Verified external URL must begin with https:// or http://.');
      return;
    }

    onUpsertOpportunity({
      id: editingOppId,
      title: oppForm.title.trim(),
      organization: oppForm.organization.trim(),
      field: oppForm.field,
      type: oppForm.type,
      location: oppForm.location.trim() || 'Remote',
      isRemote: oppForm.isRemote,
      requiredSkills: oppForm.requiredSkillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description: oppForm.description.trim(),
      duration: oppForm.duration.trim() || '8 Weeks',
      deadline: oppForm.deadline || '2027-01-31',
      verifiedApplyUrl: oppForm.verifiedApplyUrl.trim() || undefined,
    });
    setOppModalOpen(false);
  };

  const openNewMentor = () => {
    setEditingMentorId(undefined);
    setMentorForm({
      name: '',
      role: '',
      organization: '',
      field: 'Technology',
      experienceYears: 8,
      skillsText: '',
      languagesText: 'English',
      bio: '',
      mentoringAreasText: 'Portfolio reviews, Interview preparation',
      availability: '2 sessions / month · Online',
    });
    setMentorError('');
    setMentorModalOpen(true);
  };

  const openEditMentor = (mentor: MentorProfile) => {
    setEditingMentorId(mentor.id);
    setMentorForm({
      name: mentor.name,
      role: mentor.role,
      organization: mentor.organization,
      field: mentor.field,
      experienceYears: mentor.experienceYears,
      skillsText: mentor.skills.join(', '),
      languagesText: mentor.languages.join(', '),
      bio: mentor.bio,
      mentoringAreasText: mentor.mentoringAreas.join(', '),
      availability: mentor.availability,
    });
    setMentorError('');
    setMentorModalOpen(true);
  };

  const handleMentorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mentorForm.name.trim().length < 2 || mentorForm.role.trim().length < 2) {
      setMentorError('Please enter mentor name and professional role.');
      return;
    }
    if (mentorForm.bio.trim().length < 15) {
      setMentorError('Please provide a short mentor biography.');
      return;
    }

    onUpsertMentor({
      id: editingMentorId,
      name: mentorForm.name.trim(),
      role: mentorForm.role.trim(),
      organization: mentorForm.organization.trim() || 'Independent Mentor (Demo)',
      field: mentorForm.field,
      experienceYears: Number(mentorForm.experienceYears) || 1,
      skills: mentorForm.skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      languages: mentorForm.languagesText
        .split(',')
        .map((l) => l.trim())
        .filter(Boolean),
      bio: mentorForm.bio.trim(),
      mentoringAreas: mentorForm.mentoringAreasText
        .split(',')
        .map((a) => a.trim())
        .filter(Boolean),
      availability: mentorForm.availability.trim() || '2 sessions / month · Online',
    });
    setMentorModalOpen(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#0F766E]">
            Demonstration Administration Workspace
          </p>
          <h1 className="font-display mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
            Admin Demonstration Area
          </h1>
          <p className="mt-1 text-sm text-[#243B53]">
            Manage demonstration opportunities, mentor profiles, talent records, and mentorship
            requests stored in LocalStorage.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#102A43] hover:bg-slate-50 whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reset Demo Data</span>
        </button>
      </div>

      {/* Security & Architecture Transparency Notice */}
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#F4B860]/60 bg-[#F4B860]/15 p-4">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#102A43]" aria-hidden="true" />
        <div className="text-xs leading-relaxed text-[#102A43] sm:text-sm">
          <p className="font-bold">Prototype Security Notice (No Production Authentication)</p>
          <p className="mt-0.5">
            This first static frontend version does not implement server-side authentication or
            production role-based access control, and intentionally does not use a fake client-side
            admin password. All records live exclusively in your browser&apos;s LocalStorage.
          </p>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Opportunities Listed</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#102A43]">
            {state.opportunities.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Mentor Profiles</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#102A43]">
            {state.mentors.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Talent Profiles (Demo)</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#102A43]">
            {1 + state.peerTalents.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Mentorship Requests</p>
          <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#0F766E]">
            {state.mentorshipRequests.length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
        <div className="flex flex-wrap gap-1 rounded-lg bg-[#F5F8FA] p-1">
          {(
            [
              { id: 'opportunities', label: 'Manage Opportunities' },
              { id: 'mentors', label: 'Manage Mentors' },
              { id: 'talents', label: 'Talent Profiles' },
              { id: 'requests', label: 'Mentorship Requests' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === item.id
                  ? 'bg-white text-[#102A43] shadow-xs'
                  : 'text-slate-600 hover:text-[#102A43]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'opportunities' && (
          <button
            type="button"
            onClick={openNewOpp}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D655E] whitespace-nowrap"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Opportunity</span>
          </button>
        )}
        {tab === 'mentors' && (
          <button
            type="button"
            onClick={openNewMentor}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D655E] whitespace-nowrap"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Mentor</span>
          </button>
        )}
      </div>

      {/* Tab Body */}
      <div className="mt-5">
        {tab === 'opportunities' && (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-[#F5F8FA] text-xs font-semibold text-[#102A43]">
                  <tr>
                    <th className="px-4 py-3">Opportunity</th>
                    <th className="px-4 py-3">Field · Type</th>
                    <th className="px-4 py-3">Deadline</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {state.opportunities.map((opp) => (
                    <tr key={opp.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#102A43]">{opp.title}</p>
                        <p className="text-xs text-slate-500">
                          {opp.organization} · {opp.location}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#243B53]">
                        {opp.field} · {opp.type}
                      </td>
                      <td className="font-mono-tabular px-4 py-3 text-xs text-slate-600">
                        {opp.deadline}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditOpp(opp)}
                            aria-label={`Edit ${opp.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({
                                kind: 'opportunity',
                                id: opp.id,
                                label: opp.title,
                              })
                            }
                            aria-label={`Delete ${opp.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'mentors' && (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-[#F5F8FA] text-xs font-semibold text-[#102A43]">
                  <tr>
                    <th className="px-4 py-3">Mentor</th>
                    <th className="px-4 py-3">Field · Experience</th>
                    <th className="px-4 py-3">Availability</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {state.mentors.map((mentor) => (
                    <tr key={mentor.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#102A43]">{mentor.name}</p>
                        <p className="text-xs text-slate-500">
                          {mentor.role} · {mentor.organization}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#243B53]">
                        {mentor.field} ·{' '}
                        <span className="font-mono-tabular">{mentor.experienceYears} yrs</span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">{mentor.availability}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditMentor(mentor)}
                            aria-label={`Edit ${mentor.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({
                                kind: 'mentor',
                                id: mentor.id,
                                label: mentor.name,
                              })
                            }
                            aria-label={`Delete ${mentor.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'talents' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold text-[#0F766E]">Active Browser Profile</p>
              <h2 className="font-display mt-1 text-lg font-bold text-[#102A43]">
                {state.activeTalent.fullName}
              </h2>
              <p className="text-xs text-slate-600">
                {state.activeTalent.field} · {state.activeTalent.location} · Contact email masked:{' '}
                {maskEmail(state.activeTalent.email)}
              </p>
              <p className="mt-2 text-xs text-[#243B53]">
                Skills: {state.activeTalent.skills.join(' · ')}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {state.peerTalents.map((peer) => (
                <div key={peer.id} className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-xs text-slate-500">
                    {peer.field} · {peer.cityRegion}
                  </p>
                  <p className="font-display mt-1 text-sm font-bold text-[#102A43]">
                    {peer.displayName}
                  </p>
                  <p className="mt-1 text-xs text-[#0F766E]">{peer.headline}</p>
                  <p className="mt-2 text-xs text-slate-600">
                    Skills: {peer.skills.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'requests' && (
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            {state.mentorshipRequests.length === 0 ? (
              <p className="text-sm text-slate-500">No mentorship requests currently recorded.</p>
            ) : (
              <div className="space-y-3">
                {state.mentorshipRequests.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-[#F5F8FA] p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-xs text-slate-500">
                        Submitted {req.createdAt} · Applicant: {req.applicantName}
                      </p>
                      <p className="font-display text-sm font-bold text-[#102A43]">
                        Requested Mentor: {req.mentorName} ({req.mentorField})
                      </p>
                      <p className="mt-1 text-xs text-[#243B53]">
                        Focus: {req.preferredFocus} · Goal: {req.careerGoal}
                      </p>
                    </div>
                    <select
                      aria-label={`Update status for ${req.mentorName}`}
                      value={req.status}
                      onChange={(e) =>
                        onUpdateRequestStatus(
                          req.id,
                          e.target.value as MentorshipRequest['status'],
                        )
                      }
                      className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#102A43]"
                    >
                      <option value="Submitted (Demo)">Submitted (Demo)</option>
                      <option value="Reviewing (Demo)">Reviewing (Demo)</option>
                      <option value="Matched (Demo)">Matched (Demo)</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add/Edit Opportunity Modal */}
      {oppModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-[#102A43]">
                {editingOppId ? 'Edit Opportunity' : 'Add Demonstration Opportunity'}
              </h2>
              <button
                type="button"
                onClick={() => setOppModalOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleOppSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#102A43]">Title *</label>
                <input
                  type="text"
                  value={oppForm.title}
                  onChange={(e) => setOppForm({ ...oppForm, title: e.target.value })}
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A43]">Organization *</label>
                <input
                  type="text"
                  value={oppForm.organization}
                  onChange={(e) => setOppForm({ ...oppForm, organization: e.target.value })}
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#102A43]">Field</label>
                  <select
                    value={oppForm.field}
                    onChange={(e) =>
                      setOppForm({ ...oppForm, field: e.target.value as ProfessionalCategory })
                    }
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm"
                  >
                    {PROFESSIONAL_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#102A43]">Type</label>
                  <select
                    value={oppForm.type}
                    onChange={(e) =>
                      setOppForm({ ...oppForm, type: e.target.value as OpportunityType })
                    }
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm"
                  >
                    {OPPORTUNITY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#102A43]">Location</label>
                  <input
                    type="text"
                    value={oppForm.location}
                    onChange={(e) => setOppForm({ ...oppForm, location: e.target.value })}
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#102A43]">
                    <input
                      type="checkbox"
                      checked={oppForm.isRemote}
                      onChange={(e) => setOppForm({ ...oppForm, isRemote: e.target.checked })}
                      className="h-4 w-4 rounded border-slate-300"
                    />
                    Remote eligible
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#102A43]">Duration</label>
                  <input
                    type="text"
                    value={oppForm.duration}
                    onChange={(e) => setOppForm({ ...oppForm, duration: e.target.value })}
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#102A43]">Deadline</label>
                  <input
                    type="date"
                    value={oppForm.deadline}
                    onChange={(e) => setOppForm({ ...oppForm, deadline: e.target.value })}
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A43]">
                  Required Skills (comma-separated)
                </label>
                <input
                  type="text"
                  value={oppForm.requiredSkillsText}
                  onChange={(e) =>
                    setOppForm({ ...oppForm, requiredSkillsText: e.target.value })
                  }
                  placeholder="SQL, Python, Project Coordination"
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A43]">Description *</label>
                <textarea
                  rows={3}
                  value={oppForm.description}
                  onChange={(e) => setOppForm({ ...oppForm, description: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A43]">
                  Admin-Verified External Application URL (Optional)
                </label>
                <input
                  type="url"
                  value={oppForm.verifiedApplyUrl}
                  onChange={(e) => setOppForm({ ...oppForm, verifiedApplyUrl: e.target.value })}
                  placeholder="https://verified-partner.org/apply"
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              {oppError && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                  <AlertCircle className="h-4 w-4" />
                  {oppError}
                </p>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOppModalOpen(false)}
                  className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-[#102A43]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] rounded-lg bg-[#0F766E] px-5 text-xs font-semibold text-white hover:bg-[#0D655E]"
                >
                  {editingOppId ? 'Save Changes' : 'Publish Opportunity'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add/Edit Mentor Modal */}
      {mentorModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-[#102A43]">
                {editingMentorId ? 'Edit Mentor Profile' : 'Add Demonstration Mentor'}
              </h2>
              <button
                type="button"
                onClick={() => setMentorModalOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleMentorSubmit} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#102A43]">Name *</label>
                  <input
                    type="text"
                    value={mentorForm.name}
                    onChange={(e) => setMentorForm({ ...mentorForm, name: e.target.value })}
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#102A43]">Role Title *</label>
                  <input
                    type="text"
                    value={mentorForm.role}
                    onChange={(e) => setMentorForm({ ...mentorForm, role: e.target.value })}
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#102A43]">Field</label>
                  <select
                    value={mentorForm.field}
                    onChange={(e) =>
                      setMentorForm({
                        ...mentorForm,
                        field: e.target.value as ProfessionalCategory,
                      })
                    }
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm"
                  >
                    {PROFESSIONAL_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#102A43]">
                    Years Experience
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={mentorForm.experienceYears}
                    onChange={(e) =>
                      setMentorForm({ ...mentorForm, experienceYears: Number(e.target.value) })
                    }
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A43]">Organization</label>
                <input
                  type="text"
                  value={mentorForm.organization}
                  onChange={(e) => setMentorForm({ ...mentorForm, organization: e.target.value })}
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A43]">
                  Skills (comma-separated)
                </label>
                <input
                  type="text"
                  value={mentorForm.skillsText}
                  onChange={(e) => setMentorForm({ ...mentorForm, skillsText: e.target.value })}
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A43]">
                  Languages (comma-separated)
                </label>
                <input
                  type="text"
                  value={mentorForm.languagesText}
                  onChange={(e) =>
                    setMentorForm({ ...mentorForm, languagesText: e.target.value })
                  }
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A43]">
                  Mentoring Areas (comma-separated)
                </label>
                <input
                  type="text"
                  value={mentorForm.mentoringAreasText}
                  onChange={(e) =>
                    setMentorForm({ ...mentorForm, mentoringAreasText: e.target.value })
                  }
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A43]">Availability</label>
                <input
                  type="text"
                  value={mentorForm.availability}
                  onChange={(e) => setMentorForm({ ...mentorForm, availability: e.target.value })}
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A43]">Biography *</label>
                <textarea
                  rows={3}
                  value={mentorForm.bio}
                  onChange={(e) => setMentorForm({ ...mentorForm, bio: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              {mentorError && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                  <AlertCircle className="h-4 w-4" />
                  {mentorError}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setMentorModalOpen(false)}
                  className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-[#102A43]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] rounded-lg bg-[#0F766E] px-5 text-xs font-semibold text-white hover:bg-[#0D655E]"
                >
                  {editingMentorId ? 'Save Changes' : 'Add Mentor'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Dialogs */}
      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete ${deleteTarget?.kind === 'mentor' ? 'Mentor Profile' : 'Opportunity'}?`}
        description={`Are you sure you want to remove "${deleteTarget?.label}" from the demonstration dataset?`}
        confirmLabel="Delete Record"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            if (deleteTarget.kind === 'opportunity') {
              onDeleteOpportunity(deleteTarget.id);
            } else {
              onDeleteMentor(deleteTarget.id);
            }
          }
          setDeleteTarget(null);
        }}
      />

      <ConfirmModal
        open={confirmReset}
        title="Reset All Demonstration Data?"
        description="This restores all default sample mentors, opportunities, talent profile fields, and activity logs in your browser LocalStorage."
        confirmLabel="Reset Demo Data"
        variant="primary"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          onResetDemoData();
          setConfirmReset(false);
        }}
      />
    </div>
  );
};
