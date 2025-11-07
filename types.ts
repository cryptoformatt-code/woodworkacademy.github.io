// FIX: Changed icon return type to React.ReactElement to resolve JSX namespace issue.
import React from 'react';

export interface SkillCategory {
  id: string;
  name:string;
  description: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}

export interface Video {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
}

export interface SkillContent {
  summary: string;
  keyTopics: string[];
  commentHighlights: string[];
}

export interface UserComment {
  id: number;
  author: string;
  text: string;
  avatar: string;
}

export interface BlueprintItem {
  name: string;
  description: string;
}

export interface SkillBlueprint {
  toolsAndMaterials: BlueprintItem[];
  stepByStepGuide: BlueprintItem[];
  safetyPrecautions: string[];
}

export interface UserVideo {
  id: string;
  youtubeId: string;
  title: string;
  thumbnail: string;
  uploaderName: string;
  description: string;
  likes: number;
  skillCategoryId: string;
  skillCategoryName: string;
}

export interface ExternalResource {
  name: string;
  description: string;
  url: string;
  logo: string; // URL to a logo image
}

export interface Source {
  uri: string;
  title: string;
}

export interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
  sources?: Source[];
}

export interface CategoryInsights {
  keyLearnings: string;
  communitySentiment: string;
  whatViewersLiked: string[];
}
