export interface Trainer {
  id: number;
  name: string;
  specialty: string;
  image: string;
  bio?: string;
  socials?: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface Program {
  id: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  schedule: string[];
  features: string[];
  intensity: 'Low' | 'Medium' | 'High' | 'Extreme';
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content?: string;
  date: string;
  image: string;
  category: string;
  author: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
}

export interface PricingPlan {
  id: number;
  name: string;
  price: string;
  period: string;
  features: string[];
  highlight: boolean;
  description: string;
}
