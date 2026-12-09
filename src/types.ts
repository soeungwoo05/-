export type PageId = 'home' | 'about' | 'portfolio' | 'service' | 'contact';

export type ProjectCategory = 'Logo Design' | 'Brand Identity' | 'Package Design';

export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface BrandApplicationItem {
  title: string;
  description: string;
  spec: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  koreanTitle: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  client: string;
  duration: string;
  featured: boolean;
  coverImage: string;
  galleryImages: string[];
  summary: string;
  challenge: string;
  logoDesign: {
    concept: string;
    processSteps: string[];
    gridDescription: string;
    emblemType: 'luno' | 'aurum' | 'aurora' | 'flour' | 'terra' | 'custom';
  };
  brandIdentity: {
    direction: string;
    typography: {
      primary: string;
      secondary: string;
      note: string;
    };
    colors: ColorSwatch[];
    graphicMotif: string;
  };
  brandApplication: {
    overview: string;
    items: BrandApplicationItem[];
  };
  deliverables: string[];
  outcome: string;
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  koreanTitle: string;
  tagline: string;
  description: string;
  duration: string;
  idealFor: string;
  deliverables: string[];
  process: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export interface DesignInquiry {
  id: string;
  createdAt: string;
  name: string;
  brandName: string;
  contact: string;
  email: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  status: '신규' | '상담중' | '완료';
}
