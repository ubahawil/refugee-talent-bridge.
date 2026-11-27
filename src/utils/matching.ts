import {
  MatchResult,
  MentorProfile,
  Opportunity,
  TalentProfile,
} from '../types';

function normalize(text: string): string {
  return text.trim().toLowerCase();
}

function tokenizeGoals(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9+#]+/)
    .filter((word) => word.length >= 3);
}

/**
 * Ethical, transparent skills-based matching engine.
 * Strictly compares professional skills, industry field, career interests, and career goals.
 * Never uses nationality, refugee status, ethnicity, religion, or sensitive personal data.
 */
export function matchMentorsToTalent(
  talent: TalentProfile,
  mentors: MentorProfile[],
): MatchResult<MentorProfile>[] {
  const talentSkills = talent.skills.map(normalize);
  const talentInterests = talent.careerInterests.map(normalize);
  const goalTokens = new Set(tokenizeGoals(talent.careerGoals));

  return mentors
    .map((mentor) => {
      let score = 0;
      const reasons: string[] = [];

      const matchedSkills = mentor.skills.filter((skill) =>
        talentSkills.some(
          (ts) => ts === normalize(skill) || ts.includes(normalize(skill)) || normalize(skill).includes(ts),
        ),
      );

      if (matchedSkills.length > 0) {
        score += matchedSkills.length * 22;
        reasons.push(`Shares ${matchedSkills.length} skill${matchedSkills.length > 1 ? 's' : ''}: ${matchedSkills.slice(0, 3).join(', ')}`);
      }

      if (mentor.field === talent.field) {
        score += 28;
        reasons.push(`Same industry field (${mentor.field})`);
      }

      const interestHits = mentor.mentoringAreas.filter((area) => {
        const lowerArea = normalize(area);
        return (
          talentInterests.some((interest) => lowerArea.includes(interest) || interest.includes(lowerArea)) ||
          tokenizeGoals(area).some((tok) => goalTokens.has(tok))
        );
      });

      if (interestHits.length > 0) {
        score += interestHits.length * 14;
        reasons.push(`Mentors in ${interestHits[0].toLowerCase()}`);
      }

      const languageOverlap = mentor.languages.filter((lang) =>
        talent.languages.map(normalize).includes(normalize(lang)),
      );
      if (languageOverlap.length > 0) {
        score += 10;
        reasons.push(`Common working language (${languageOverlap[0]})`);
      }

      if (reasons.length === 0) {
        reasons.push(`Broad cross-sector guidance in ${mentor.field}`);
        score = 15;
      }

      return {
        item: mentor,
        score: Math.min(99, score),
        matchedSkills,
        reasons,
      };
    })
    .sort((a, b) => b.score - a.score);
}

export function matchOpportunitiesToTalent(
  talent: TalentProfile,
  opportunities: Opportunity[],
): MatchResult<Opportunity>[] {
  const talentSkills = talent.skills.map(normalize);
  const talentInterests = talent.careerInterests.map(normalize);
  const goalTokens = new Set(tokenizeGoals(talent.careerGoals));

  return opportunities
    .map((opp) => {
      let score = 0;
      const reasons: string[] = [];

      const matchedSkills = opp.requiredSkills.filter((skill) =>
        talentSkills.some(
          (ts) => ts === normalize(skill) || ts.includes(normalize(skill)) || normalize(skill).includes(ts),
        ),
      );

      if (matchedSkills.length > 0) {
        score += matchedSkills.length * 24;
        reasons.push(`Matches your skills in ${matchedSkills.slice(0, 3).join(', ')}`);
      }

      if (opp.field === talent.field) {
        score += 26;
        reasons.push(`Aligned with your ${talent.field} track`);
      }

      const oppKeywords = tokenizeGoals(`${opp.title} ${opp.description} ${opp.type}`);
      const interestMatch = talentInterests.find((interest) =>
        oppKeywords.some((kw) => interest.includes(kw)),
      );
      if (interestMatch) {
        score += 14;
        reasons.push(`Matches career interest (${interestMatch})`);
      } else if (oppKeywords.some((kw) => goalTokens.has(kw))) {
        score += 10;
        reasons.push(`Supports your stated career goals`);
      }

      if (opp.isRemote) {
        score += 6;
      }

      if (reasons.length === 0) {
        reasons.push(`Cross-sector ${opp.type.toLowerCase()} opportunity`);
        score = 18;
      }

      return {
        item: opp,
        score: Math.min(99, score),
        matchedSkills,
        reasons,
      };
    })
    .sort((a, b) => b.score - a.score);
}

export function calculateProfileCompletion(talent: TalentProfile): {
  percentage: number;
  missingItems: string[];
} {
  const checks: Array<{ label: string; done: boolean; weight: number }> = [
    { label: 'Full name & location', done: Boolean(talent.fullName.trim() && talent.location.trim()), weight: 15 },
    { label: 'Contact email (kept private)', done: Boolean(talent.email.trim()), weight: 10 },
    { label: 'Professional field & bio', done: Boolean(talent.field && talent.bio.trim().length >= 30), weight: 15 },
    { label: 'At least 3 professional skills', done: talent.skills.length >= 3, weight: 15 },
    { label: 'Languages & career interests', done: talent.languages.length >= 1 && talent.careerInterests.length >= 1, weight: 10 },
    { label: 'Career goals statement', done: talent.careerGoals.trim().length >= 20, weight: 10 },
    { label: 'Education or work experience entry', done: talent.education.length > 0 || talent.experience.length > 0, weight: 15 },
    { label: 'Portfolio project or URL', done: talent.projects.length > 0 || Boolean(talent.portfolioUrl.trim()), weight: 10 },
  ];

  const earned = checks.reduce((sum, item) => (item.done ? sum + item.weight : sum), 0);
  const missingItems = checks.filter((item) => !item.done).map((item) => item.label);

  return {
    percentage: Math.min(100, earned),
    missingItems,
  };
}

export function isValidVerifiedHttpUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
