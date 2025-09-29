export type Language = 'en' | 'hi';

export interface UserProfile {
  education: string;
  skills: string[];
  interests: string[];
  location: string;
}

export interface Internship {
  title: string;
  company: string;
  location: string;
  description: string;
  matchReason: string;
}

export interface SkillGapItem {
  skill: string;
  quickFix: string;
}

export interface CareerPathItem {
  path: string;
  description: string;
}

export interface RecommendationResponse {
  internships: Internship[];
  skillGap: SkillGapItem[];
  careerPathways: CareerPathItem[];
}
