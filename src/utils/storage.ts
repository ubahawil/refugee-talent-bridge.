import { INITIAL_BRIDGE_STATE } from '../data/demoData';
import { BridgeState } from '../types';

const STORAGE_KEY = 'rtb_demo_state_v1';

export function loadBridgeState(): BridgeState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return structuredClone(INITIAL_BRIDGE_STATE);
    }
    const parsed = JSON.parse(raw) as Partial<BridgeState>;
    return {
      activeTalent: parsed.activeTalent ?? structuredClone(INITIAL_BRIDGE_STATE.activeTalent),
      peerTalents: Array.isArray(parsed.peerTalents)
        ? parsed.peerTalents
        : structuredClone(INITIAL_BRIDGE_STATE.peerTalents),
      mentors: Array.isArray(parsed.mentors)
        ? parsed.mentors
        : structuredClone(INITIAL_BRIDGE_STATE.mentors),
      opportunities: Array.isArray(parsed.opportunities)
        ? parsed.opportunities
        : structuredClone(INITIAL_BRIDGE_STATE.opportunities),
      mentorshipRequests: Array.isArray(parsed.mentorshipRequests)
        ? parsed.mentorshipRequests
        : structuredClone(INITIAL_BRIDGE_STATE.mentorshipRequests),
      savedOpportunityIds: Array.isArray(parsed.savedOpportunityIds)
        ? parsed.savedOpportunityIds
        : structuredClone(INITIAL_BRIDGE_STATE.savedOpportunityIds),
      applications: Array.isArray(parsed.applications) ? parsed.applications : [],
      joinedCommunityIds: Array.isArray(parsed.joinedCommunityIds)
        ? parsed.joinedCommunityIds
        : structuredClone(INITIAL_BRIDGE_STATE.joinedCommunityIds),
      registeredEventIds: Array.isArray(parsed.registeredEventIds)
        ? parsed.registeredEventIds
        : structuredClone(INITIAL_BRIDGE_STATE.registeredEventIds),
      activities: Array.isArray(parsed.activities)
        ? parsed.activities
        : structuredClone(INITIAL_BRIDGE_STATE.activities),
    };
  } catch {
    return structuredClone(INITIAL_BRIDGE_STATE);
  }
}

export function saveBridgeState(state: BridgeState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors cleanly in restricted private browsing modes
  }
}

export function resetBridgeState(): BridgeState {
  const fresh = structuredClone(INITIAL_BRIDGE_STATE);
  saveBridgeState(fresh);
  return fresh;
}
