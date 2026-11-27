import { useCallback, useEffect, useState } from 'react';
import {
  ActivityItem,
  BridgeState,
  MentorProfile,
  MentorshipRequest,
  Opportunity,
  PortfolioProject,
  TalentProfile,
} from '../types';
import { loadBridgeState, resetBridgeState, saveBridgeState } from '../utils/storage';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  message: string;
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function useBridgeData() {
  const [state, setState] = useState<BridgeState>(() => loadBridgeState());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveBridgeState(state);
  }, [state]);

  const notify = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = makeId('toast');
    setToasts((prev) => [...prev, { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const appendActivity = (activities: ActivityItem[], action: string, detail: string): ActivityItem[] => {
    return [
      { id: makeId('act'), action, detail, timestamp: todayIso() },
      ...activities,
    ].slice(0, 20);
  };

  const updateTalentProfile = useCallback(
    (updated: TalentProfile) => {
      setState((prev) => ({
        ...prev,
        activeTalent: { ...updated, updatedAt: todayIso() },
        activities: appendActivity(
          prev.activities,
          'Profile updated',
          `Saved changes for ${updated.fullName} (${updated.field}).`,
        ),
      }));
      notify('Your professional profile has been saved locally in this browser.');
    },
    [notify],
  );

  const savePortfolioProject = useCallback(
    (project: Omit<PortfolioProject, 'id'> & { id?: string }) => {
      setState((prev) => {
        const isEditing = Boolean(project.id);
        const nextProject: PortfolioProject = {
          ...project,
          id: project.id ?? makeId('proj'),
        };
        const projects = isEditing
          ? prev.activeTalent.projects.map((p) => (p.id === nextProject.id ? nextProject : p))
          : [nextProject, ...prev.activeTalent.projects];

        return {
          ...prev,
          activeTalent: {
            ...prev.activeTalent,
            projects,
            updatedAt: todayIso(),
          },
          activities: appendActivity(
            prev.activities,
            isEditing ? 'Portfolio project updated' : 'Portfolio project added',
            nextProject.title,
          ),
        };
      });
      notify(project.id ? 'Project updated in your portfolio.' : 'New project added to your portfolio.');
    },
    [notify],
  );

  const deletePortfolioProject = useCallback(
    (projectId: string) => {
      setState((prev) => {
        const target = prev.activeTalent.projects.find((p) => p.id === projectId);
        return {
          ...prev,
          activeTalent: {
            ...prev.activeTalent,
            projects: prev.activeTalent.projects.filter((p) => p.id !== projectId),
            updatedAt: todayIso(),
          },
          activities: appendActivity(
            prev.activities,
            'Portfolio project removed',
            target?.title ?? 'Removed portfolio entry',
          ),
        };
      });
      notify('Portfolio project deleted.', 'info');
    },
    [notify],
  );

  const submitMentorshipRequest = useCallback(
    (mentor: MentorProfile, payload: { careerGoal: string; preferredFocus: string; message: string }) => {
      const request: MentorshipRequest = {
        id: makeId('req'),
        mentorId: mentor.id,
        mentorName: mentor.name,
        mentorField: mentor.field,
        applicantName: state.activeTalent.fullName || 'Demo Candidate',
        careerGoal: payload.careerGoal.trim(),
        preferredFocus: payload.preferredFocus.trim(),
        message: payload.message.trim(),
        createdAt: todayIso(),
        status: 'Submitted (Demo)',
      };

      setState((prev) => ({
        ...prev,
        mentorshipRequests: [request, ...prev.mentorshipRequests],
        activities: appendActivity(
          prev.activities,
          'Mentorship requested',
          `Demo request saved for ${mentor.name} (${mentor.field}).`,
        ),
      }));
      notify(
        `Demonstration mentorship request for ${mentor.name} saved locally. No real external message was sent.`,
      );
    },
    [notify, state.activeTalent.fullName],
  );

  const withdrawMentorshipRequest = useCallback(
    (requestId: string) => {
      setState((prev) => ({
        ...prev,
        mentorshipRequests: prev.mentorshipRequests.filter((r) => r.id !== requestId),
        activities: appendActivity(
          prev.activities,
          'Mentorship request withdrawn',
          'Removed demonstration mentorship request.',
        ),
      }));
      notify('Mentorship request removed.', 'info');
    },
    [notify],
  );

  const toggleSaveOpportunity = useCallback(
    (opportunity: Opportunity) => {
      setState((prev) => {
        const exists = prev.savedOpportunityIds.includes(opportunity.id);
        const savedOpportunityIds = exists
          ? prev.savedOpportunityIds.filter((id) => id !== opportunity.id)
          : [opportunity.id, ...prev.savedOpportunityIds];
        return {
          ...prev,
          savedOpportunityIds,
          activities: appendActivity(
            prev.activities,
            exists ? 'Opportunity unsaved' : 'Opportunity saved',
            opportunity.title,
          ),
        };
      });
    },
    [],
  );

  const submitDemoApplication = useCallback(
    (opportunity: Opportunity, coverNote: string) => {
      setState((prev) => ({
        ...prev,
        applications: [
          {
            id: makeId('app'),
            opportunityId: opportunity.id,
            opportunityTitle: opportunity.title,
            organization: opportunity.organization,
            applicantName: prev.activeTalent.fullName || 'Demo Candidate',
            coverNote: coverNote.trim(),
            submittedAt: todayIso(),
          },
          ...prev.applications,
        ],
        activities: appendActivity(
          prev.activities,
          'Demo application recorded',
          `${opportunity.title} at ${opportunity.organization}`,
        ),
      }));
      notify(`Demo application recorded for ${opportunity.title}. This prototype stores applications locally.`);
    },
    [notify],
  );

  const toggleJoinCommunity = useCallback(
    (communityId: string, communityName: string) => {
      setState((prev) => {
        const joined = prev.joinedCommunityIds.includes(communityId);
        return {
          ...prev,
          joinedCommunityIds: joined
            ? prev.joinedCommunityIds.filter((id) => id !== communityId)
            : [...prev.joinedCommunityIds, communityId],
          activities: appendActivity(
            prev.activities,
            joined ? 'Left community group' : 'Joined community group',
            communityName,
          ),
        };
      });
    },
    [],
  );

  const toggleRegisterEvent = useCallback(
    (eventId: string, eventTitle: string) => {
      setState((prev) => {
        const registered = prev.registeredEventIds.includes(eventId);
        return {
          ...prev,
          registeredEventIds: registered
            ? prev.registeredEventIds.filter((id) => id !== eventId)
            : [...prev.registeredEventIds, eventId],
          activities: appendActivity(
            prev.activities,
            registered ? 'Cancelled event RSVP' : 'Registered for demo event',
            eventTitle,
          ),
        };
      });
    },
    [],
  );

  // Admin demonstration actions
  const upsertOpportunity = useCallback(
    (opp: Omit<Opportunity, 'id' | 'isDemo'> & { id?: string }) => {
      setState((prev) => {
        const isEdit = Boolean(opp.id);
        const record: Opportunity = {
          ...opp,
          id: opp.id ?? makeId('opp'),
          isDemo: true,
        };
        return {
          ...prev,
          opportunities: isEdit
            ? prev.opportunities.map((o) => (o.id === record.id ? record : o))
            : [record, ...prev.opportunities],
          activities: appendActivity(
            prev.activities,
            isEdit ? 'Admin edited opportunity' : 'Admin added opportunity',
            record.title,
          ),
        };
      });
      notify(opp.id ? 'Demonstration opportunity updated.' : 'New demonstration opportunity published.');
    },
    [notify],
  );

  const deleteOpportunity = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        opportunities: prev.opportunities.filter((o) => o.id !== id),
        savedOpportunityIds: prev.savedOpportunityIds.filter((sid) => sid !== id),
        activities: appendActivity(prev.activities, 'Admin removed opportunity', `Removed listing ${id}`),
      }));
      notify('Demonstration opportunity deleted.', 'info');
    },
    [notify],
  );

  const upsertMentor = useCallback(
    (mentor: Omit<MentorProfile, 'id' | 'isDemo'> & { id?: string }) => {
      setState((prev) => {
        const isEdit = Boolean(mentor.id);
        const record: MentorProfile = {
          ...mentor,
          id: mentor.id ?? makeId('mentor'),
          isDemo: true,
        };
        return {
          ...prev,
          mentors: isEdit
            ? prev.mentors.map((m) => (m.id === record.id ? record : m))
            : [record, ...prev.mentors],
          activities: appendActivity(
            prev.activities,
            isEdit ? 'Admin updated mentor' : 'Admin added mentor',
            record.name,
          ),
        };
      });
      notify(mentor.id ? 'Mentor profile updated.' : 'New demonstration mentor added.');
    },
    [notify],
  );

  const deleteMentor = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        mentors: prev.mentors.filter((m) => m.id !== id),
        activities: appendActivity(prev.activities, 'Admin removed mentor', `Removed mentor ${id}`),
      }));
      notify('Mentor profile deleted.', 'info');
    },
    [notify],
  );

  const updateMentorshipRequestStatus = useCallback(
    (requestId: string, status: MentorshipRequest['status']) => {
      setState((prev) => ({
        ...prev,
        mentorshipRequests: prev.mentorshipRequests.map((req) =>
          req.id === requestId ? { ...req, status } : req,
        ),
        activities: appendActivity(
          prev.activities,
          'Request status updated',
          `Demo request marked as ${status}.`,
        ),
      }));
      notify(`Request status updated to ${status}.`);
    },
    [notify],
  );

  const resetAllDemoData = useCallback(() => {
    const fresh = resetBridgeState();
    setState(fresh);
    notify('All demonstration data has been reset to defaults.', 'info');
  }, [notify]);

  return {
    state,
    toasts,
    notify,
    dismissToast,
    updateTalentProfile,
    savePortfolioProject,
    deletePortfolioProject,
    submitMentorshipRequest,
    withdrawMentorshipRequest,
    toggleSaveOpportunity,
    submitDemoApplication,
    toggleJoinCommunity,
    toggleRegisterEvent,
    upsertOpportunity,
    deleteOpportunity,
    upsertMentor,
    deleteMentor,
    updateMentorshipRequestStatus,
    resetAllDemoData,
  };
}
