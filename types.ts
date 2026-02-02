export type NewsCategory = 'Culture' | 'Sports' | 'Geopolitics' | 'Politics' | 'Conflict' | 'Economy' | 'Technology' | 'World' | 'Health' | 'Science';

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  source: string;
  category: NewsCategory;
  priority: 'hero' | 'featured' | 'standard';
  imageSeed: string; // Fallback for picsum
  imagePrompt?: string; // Prompt for GenAI
  imageUrl?: string; // Generated image URL (base64)
  readTime: string;
}

export interface GroundingSource {
    web?: {
        uri: string;
        title: string;
    }
}