export interface PhotographerProfile {
  name: string;
  bio: string;
  profileImageUrl: string;
  contactEmail: string;
  phone?: string;
  address?: string;
  websiteUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  facebookUrl?: string;
  logo?: File;
  portfolio?: File[];
}

export interface Photo {
  id: string;
  url: string;
  thumbnailUrl?: string;
  title: string;
  date?: string;
  width?: number;
  height?: number;
  shareLink?: string;
  matchScore?: number;
  takenAt?: string;
  boundingBox?: {
    Width: number;
    Height: number;
    Left: number;
    Top: number;
  };
}

export interface PhotographerRegistration {
  email: string;
  password: string;
  fullName: string;
  description: string;
  address: string;
  websiteUrl?: string;
  phone: string;
  logo: File | null;
  portfolio: File[];
  instagramUrl?: string;
  tiktokUrl?: string;
  facebookUrl?: string;
  termsAccepted: boolean;
}

export type EventScope = 'all' | 'own' | 'referral';

export interface PhotographerCoupon {
  code: string | null;
  discount: number | null;
  active: boolean;
  redemptions: number;
}

export interface GeneralCoupon {
  code: string;
  discount: number;
  active: boolean;
  redemptions: number;
}

export interface CouponQuote {
  code: string;
  discount: number;
  photographer_name: string;
  prices: Record<'basic' | 'premium' | 'gold', { original: number; discounted: number }>;
}

export interface Event {
  id: string;
  photographerId?: string;
  name: string;
  date: string;
  location: string;
  coverImage: string;
  photoCount: number;
  guestVisits: number;
  downloads: number;
  uniqueLink: string;
  expiryDate: string;
  status: 'active' | 'expired';
  phoneSaves?: number;
  slug?: string;
  coupleSlug?: string;
  packageType?: 'basic' | 'premium' | 'gold';
  leadsCount?: number;
  likesCount?: number;

  stats?: {
    views_count?: number;
    downloads_count?: number;
    contact_saved_count?: number;
    traffic_facebook?: number;
    traffic_instagram?: number;
    traffic_tiktok?: number;
    traffic_website?: number;
    traffic_other?: number;
  };

  mode?: 'guest' | 'full';
  createdAs?: string;
  couponCode?: string;
  couponDiscount?: number;
  referredByPhotographerId?: number;
  isReferral?: boolean;

  // Publishing & Processing
  isPublished?: boolean;
  initialProcessingDone?: boolean; // Frontend property (camelCase)
  createdAt?: string;
}

export interface Batch {
  id: string;
  eventId: number;
  totalImages: number;
  processedImages: number;
  status: 'processing' | 'done' | 'failed';
  isInitial: boolean;
  createdAt: string;
}

export interface ProcessingStatus {
  event_id: number;
  total_images_for_event: number;
  total_processed_for_event: number;
  has_initial_batches: boolean;
  all_initial_batches_done: boolean;
  initial_processing_done: boolean;
  is_published: boolean;
}

export interface EventUploadResponse {
  batch: Batch;
  images: Photo[];
}

export interface DashboardStats {
  totalLeads?: number;
  avgLeadsPerEvent?: number;
  maxLeadsPerEvent?: number;
  totalDownloads: number;
  totalPageVisits: number;
  phoneSaves: number;
  activeEvents: number;
  expiredEvents: number;
  // maxEvents removed - not used in UI
  totalEvents: number;
  totalImages: number;
  totalSocialTraffic: number;
  trafficFacebook: number;
  trafficInstagram: number;
  trafficTiktok: number;
  trafficWebsite: number;
  avgDownloadsPerEvent: number;
  avgPageVisitsPerEvent: number;
  avgPhoneSavesPerEvent: number;
  avgImagesPerEvent: number;
  avgSocialTrafficPerEvent: number;
  maxDownloadsPerEvent: number;
  maxPageVisitsPerEvent: number;
  maxPhoneSavesPerEvent: number;
  maxImagesPerEvent: number;
  maxSocialTrafficPerEvent: number;

  // Likes statistics
  totalLikes: number;
  avgLikesPerEvent: number;
  maxLikesPerEvent: number;

  statsBasic?: {
    total: number;
    active: number;
  };
  statsPremium?: {
    total: number;
    active: number;
  };
  statsGold?: {
    total: number;
    active: number;
  };
}