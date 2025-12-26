
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  longDescription: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'Web' | 'App' | 'Software' | 'Custom';
  description: string;
  imageUrl: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}
