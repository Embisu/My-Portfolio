// --- TYPES & INTERFACES ---

export type Category =
  | 'SEO'
  | 'AI Marketing'
  | 'General Marketing'
  | 'Neuromarketing'
  | 'Review Hue'
  | 'Review Da Nang';

export type FoodDishType = 'Bun Bo' | 'Com Hen' | 'Banh Canh' | 'Other';

export interface GlobalConfig {
  siteTitle: string;
  heroTitle: string;
  heroSlogan: string;
  footerText: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    email?: string;
    facebook?: string;
  };
}

export interface FoodReview {
  id: string;
  shopName: string;
  dishType: FoodDishType;
  address: string;
  rating: number; // 1-10
  review: string;
  image: string;
  date: string;
}

export interface Post {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: Category;
  createdAt: string;
}

export interface Stat {
  id: string;
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  type: string;
  imageUrl: string;
  description: string;
  link?: string;
}

// --- KEYS & SEED DATA ---

const KEYS = {
  CONFIG: 'portfolio_config',
  POSTS: 'portfolio_posts',
  STATS: 'portfolio_stats',
  PROJECTS: 'portfolio_projects',
  FOOD_REVIEWS: 'portfolio_food_reviews'
};

const SEED_DATA = {
  config: {
    siteTitle: 'PHAND.',
    heroTitle: 'Marketing Leader | Growth Hacker',
    heroSlogan: 'Biến dữ liệu thành doanh thu đột phá',
    footerText: '© 2026 Phan Ho Thanh Dat. All Rights Reserved.',
    socials: {
      email: 'contact@phand.dev',
      linkedin: '#',
      twitter: '#'
    }
  } as GlobalConfig,

  stats: [
    { id: '1', label: 'Years Exp', value: '6+' },
    { id: '2', label: 'Revenue Growth', value: '200%' },
    { id: '3', label: 'Projects', value: '100+' },
    { id: '4', label: 'Reach', value: '5M+' }
  ] as Stat[],

  projects: [
    {
      id: '1',
      title: 'MoMo Super App',
      type: 'Fintech',
      imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80',
      description: 'Viral campaign reaching 5M+ views, driving 200k user acquisitions.',
      link: '#'
    },
    {
      id: '2',
      title: 'Dibao Electric',
      type: 'E-commerce',
      imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
      description: 'Best-seller campaign 2024 with 300% ROI.',
      link: '#'
    },
    {
      id: '3',
      title: 'Summoners War',
      type: 'Gaming',
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
      description: 'Top 10 Grossing Strategy execution in VN market.',
      link: '#'
    }
  ] as Project[],

  posts: [
    {
      id: '1',
      title: 'The Evolution of SEO in 2026',
      summary: 'Adapting to AI-first search engines and zero-click searches.',
      content: 'Search Engine Optimization is rapidly evolving...',
      category: 'SEO',
      createdAt: new Date().toISOString()
    },
    // ... more posts if needed
  ] as Post[],

  foodReviews: [
    { id: '1', shopName: 'Bún Bò O Cương', dishType: 'Bun Bo', address: '06 Tran Thuc Nhan', rating: 9.5, review: 'Best broth in town.', image: 'https://images.unsplash.com/photo-1582878826618-c05326eff950?auto=format&fit=crop&w=800&q=80', date: new Date().toISOString() },
    { id: '2', shopName: 'Bún Bò Mệ Kéo', dishType: 'Bun Bo', address: '20 Bach Dang', rating: 9.0, review: 'Spicy and authentic.', image: 'https://images.unsplash.com/photo-1582878826618-c05326eff950?auto=format&fit=crop&w=800&q=80', date: new Date().toISOString() },
    { id: '3', shopName: 'Bún Bò O Phượng', dishType: 'Bun Bo', address: 'Nguyen Khuyen', rating: 8.8, review: 'Good meat quality.', image: 'https://images.unsplash.com/photo-1582878826618-c05326eff950?auto=format&fit=crop&w=800&q=80', date: new Date().toISOString() },
    { id: '4', shopName: 'Bún Bò Khuya', dishType: 'Bun Bo', address: 'Hung Vuong', rating: 8.5, review: 'Perfect for late night.', image: 'https://images.unsplash.com/photo-1582878826618-c05326eff950?auto=format&fit=crop&w=800&q=80', date: new Date().toISOString() },
    { id: '5', shopName: 'Bún Bò Ba Hung', dishType: 'Bun Bo', address: 'Truong Dinh', rating: 8.0, review: 'Decent option.', image: 'https://images.unsplash.com/photo-1582878826618-c05326eff950?auto=format&fit=crop&w=800&q=80', date: new Date().toISOString() },
    { id: '6', shopName: 'Com Hen Hoa Dong', dishType: 'Com Hen', address: 'Vi Da', rating: 9.2, review: 'Iconic spot.', image: 'https://images.unsplash.com/photo-1631707920364-582c6113b192?auto=format&fit=crop&w=800&q=80', date: new Date().toISOString() },
    { id: '7', shopName: 'Com Hen 17', dishType: 'Com Hen', address: 'Han Mac Tu', rating: 8.5, review: 'Local favorite.', image: 'https://images.unsplash.com/photo-1631707920364-582c6113b192?auto=format&fit=crop&w=800&q=80', date: new Date().toISOString() },
    { id: '8', shopName: 'Com Hen Ty Hon', dishType: 'Com Hen', address: 'Pham Hong Thai', rating: 8.2, review: 'Cheap and tasty.', image: 'https://images.unsplash.com/photo-1631707920364-582c6113b192?auto=format&fit=crop&w=800&q=80', date: new Date().toISOString() },
  ] as FoodReview[]
};

// --- GETTERS ---

export const getConfig = (): GlobalConfig => {
  if (typeof window === 'undefined') return SEED_DATA.config;
  const stored = localStorage.getItem(KEYS.CONFIG);
  return stored ? JSON.parse(stored) : SEED_DATA.config;
};

export const getStats = (): Stat[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(KEYS.STATS);
  return stored ? JSON.parse(stored) : [];
};

export const getProjects = (): Project[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(KEYS.PROJECTS);
  return stored ? JSON.parse(stored) : [];
};

export const getPosts = (): Post[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(KEYS.POSTS);
  return stored ? JSON.parse(stored) : [];
};

export const getFoodReviews = (): FoodReview[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(KEYS.FOOD_REVIEWS);
  return stored ? JSON.parse(stored) : [];
};

export const getPostsByCategory = (category: string): Post[] => {
  const posts = getPosts();
  return posts.filter(post => post.category === category);
};

// --- SETTERS ---

export const saveConfig = (config: GlobalConfig) => {
  localStorage.setItem(KEYS.CONFIG, JSON.stringify(config));
};

export const saveStats = (stats: Stat[]) => {
  localStorage.setItem(KEYS.STATS, JSON.stringify(stats));
};

export const saveProjects = (projects: Project[]) => {
  localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
};

export const saveFoodReviews = (reviews: FoodReview[]) => {
  localStorage.setItem(KEYS.FOOD_REVIEWS, JSON.stringify(reviews));
};

export const savePost = (post: Omit<Post, 'id' | 'createdAt'>): Post => {
  const posts = getPosts();
  const newPost: Post = {
    ...post,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const updatedPosts = [newPost, ...posts];
  localStorage.setItem(KEYS.POSTS, JSON.stringify(updatedPosts));
  return newPost;
};

// --- INITIALIZER ---

export const initializeData = () => {
  if (typeof window === 'undefined') return;

  // Check if critical data exists, if not, re-seed.
  // For this update, we might want to force update Config if it's the old Profile format, 
  // but simpler to just set if missing.

  if (!localStorage.getItem(KEYS.CONFIG)) {
    localStorage.setItem(KEYS.CONFIG, JSON.stringify(SEED_DATA.config));
  }
  if (!localStorage.getItem(KEYS.STATS)) {
    localStorage.setItem(KEYS.STATS, JSON.stringify(SEED_DATA.stats));
  }
  if (!localStorage.getItem(KEYS.PROJECTS)) {
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(SEED_DATA.projects));
  }
  if (!localStorage.getItem(KEYS.POSTS)) {
    localStorage.setItem(KEYS.POSTS, JSON.stringify(SEED_DATA.posts));
  }
  if (!localStorage.getItem(KEYS.FOOD_REVIEWS)) {
    localStorage.setItem(KEYS.FOOD_REVIEWS, JSON.stringify(SEED_DATA.foodReviews));
  }
};
