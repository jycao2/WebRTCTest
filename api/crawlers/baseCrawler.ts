import { Product } from '../utils/types';

abstract class BaseCrawler {
  protected platform: string;

  constructor(platform: string) {
    this.platform = platform;
  }

  abstract crawl(keyword: string, limit: number): Promise<Product[]>;

  protected generateId(name: string): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `${this.platform}-${timestamp}-${random}`;
  }
}

export default BaseCrawler;