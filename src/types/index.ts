export type PageRoute =
  | 'home'
  | 'profile'
  | 'mentors'
  | 'opportunities'
  | 'network'
  | 'portfolio'
  | 'dashboard'
  | 'admin'
  | 'about'
  | 'privacy'
  | 'terms'
  | 'contact';

export type ProfessionalCategory =
  | 'Technology'
  | 'Healthcare'
  | 'Education'
  | 'Business'
  | 'Engineering'
  | 'Finance'
  | 'Agriculture'
  | 'Social development';

export type OpportunityType =
  | 'Internship'
  | 'Fellowship'
  | 'Returnship'
  | 'Short-term project'
  | 'Volunteering'
  | 'Remote work'
  | 'Skills-based placement';

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  role: string;
  category: ProfessionalCategory;
  summary: string;
  skillsUsed: string[];
  outcome: string;
  projectUrl?: string;
}

export interface CertificateEntry {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface TalentProfile {
  id: string;
  fullName: string;
  email: string;
  location: string;
  field: ProfessionalCategory;
  educationLevel: string;
  yearsExperience: number;
  skills: string[];
  languages: string[];
  careerInterests: string[];
  careerGoals: string;
  bio: string;
  portfolioUrl: string;
  linkedinUrl: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: PortfolioProject[];
  certificates: CertificateEntry[];
  updatedAt: string;
  isDemo?: boolean;
}

export interface PublicPeerProfile {
  id: string;
  displayName: string;
  headline: string;
  cityRegion: string;
  field: ProfessionalCategory;
  yearsExperience: number;
  skills: string[];
  languages: string[];
  careerInterests: string[];
  bio: string;
  isDemo: boolean;
}

export interface MentorProfile {
  id: string;
  name: string;
  role: string;
  organization: string;
  field: ProfessionalCategory;
  experienceYears: number;
  skills: string[];
  languages: string[];
  bio: string;
  mentoringAreas: string[];
  availability: string;
  avatarUrl?: string;
  isDemo: boolean;
}

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  field: ProfessionalCategory;
  type: OpportunityType;
  location: string;
  isRemote: boolean;
  requiredSkills: string[];
  description: string;
  duration: string;
  deadline: string;
  verifiedApplyUrl?: string;
  isDemo: boolean;
}

export interface MentorshipRequest {
  id: string;
  mentorId: string;
  mentorName: string;
  mentorField: ProfessionalCategory;
  applicantName: string;
  careerGoal: string;
  preferredFocus: string;
  message: string;
  createdAt: string;
  status: 'Submitted (Demo)' | 'Reviewing (Demo)' | 'Matched (Demo)';
}

export interface OpportunityApplication {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  organization: string;
  applicantName: string;
  coverNote: string;
  submittedAt: string;
}

export interface CommunityGroup {
  id: string;
  name: string;
  category: ProfessionalCategory;
  memberCount: number;
  cadence: string;
  description: string;
  isDemo: boolean;
}

export interface NetworkEvent {
  id: string;
  title: string;
  host: string;
  category: ProfessionalCategory;
  dateLabel: string;
  format: 'Online' | 'Hybrid' | 'In-person (Regional Hub)';
  description: string;
  isDemo: boolean;
}

export interface ActivityItem {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
}

export interface BridgeState {
  activeTalent: TalentProfile;
  peerTalents: PublicPeerProfile[];
  mentors: MentorProfile[];
  opportunities: Opportunity[];
  mentorshipRequests: MentorshipRequest[];
  savedOpportunityIds: string[];
  applications: OpportunityApplication[];
  joinedCommunityIds: string[];
  registeredEventIds: string[];
  activities: ActivityItem[];
}

export interface MatchResult<T> {
  item: T;
  score: number;
  matchedSkills: string[];
  reasons: string[];
}
