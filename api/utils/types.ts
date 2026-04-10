export interface Product {
  id: string;
  name: string;
  price: number;
  sales: number;
  rating: number;
  store: string;
  platform: string;
  url: string;
  image: string;
  crawledAt: Date;
  valueScore?: number; // Calculated value-for-money score
}

export interface CrawlRequest {
  keyword: string;
  platforms: string[]; // ['jd', 'taobao', 'pinduoduo']
  limit?: number; // Optional, default: 10
}

export interface ApiResponse {
  success: boolean;
  data?: Product[];
  error?: string;
}