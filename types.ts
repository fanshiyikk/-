
export enum Category {
  LITERATURE = 'Literature',
  ART = 'Art',
  PHOTOGRAPHY = 'Photography'
}

export interface WorkItem {
  id: string;
  title: string;
  category: Category;
  description: string;
  content?: string; // For literature
  imageUrl: string;
  date: string;
  tags: string[];
}

export type ViewState = 'home' | 'literature' | 'art' | 'photography' | 'about' | 'muse';
