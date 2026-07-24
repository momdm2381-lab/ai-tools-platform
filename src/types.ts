export type ToolCategory = 
  | 'all'
  | 'chatbot'
  | 'images_video'
  | 'video'
  | 'audio_music'
  | 'writing'
  | 'coding'
  | 'productivity'
  | 'marketing'
  | 'automation'
  | 'research'
  | 'website'
  | '3d_design'
  | 'education'
  | 'business_finance';

export interface LocalizedString {
  ar: string;
  en: string;
}

export interface AITool {
  id: string;
  name: string;
  description: LocalizedString;
  category: ToolCategory;
  categoryLabel: LocalizedString;
  usersCount: number; // e.g. 9800000
  usersFormatted: string; // e.g. "9.8M"
  url: string;
  icon: string; // Emoji or Lucide icon key
  rank: number;
  rating: number; // e.g. 4.9
  pricing?: 'Free' | 'Freemium' | 'Paid';
  commission?: string;
  cookieDays?: string;
  status?: string;
  isCustom?: boolean;
  featured?: boolean;
  tags?: string[];
}

export type Language = 'ar' | 'en';

export type SortBy = 'rank' | 'users' | 'rating' | 'name';
