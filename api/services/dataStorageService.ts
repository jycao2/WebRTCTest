import fs from 'fs';
import path from 'path';
import { Product } from '../utils/types';

class DataStorageService {
  private dataDir: string;
  private sampleDataPath: string;

  constructor() {
    this.dataDir = path.join(__dirname, '../../data');
    this.sampleDataPath = path.join(this.dataDir, 'sample-data.json');
  }

  async loadSampleData(): Promise<Product[]> {
    try {
      const data = fs.readFileSync(this.sampleDataPath, 'utf8');
      const products = JSON.parse(data);
      return products.map((product: any) => ({
        ...product,
        crawledAt: new Date(product.crawledAt)
      }));
    } catch (error) {
      console.error('Error loading sample data:', error);
      return [];
    }
  }

  async saveData(products: Product[], filename: string): Promise<void> {
    try {
      const filePath = path.join(this.dataDir, filename);
      fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
    } catch (error) {
      console.error('Error saving data:', error);
      throw error;
    }
  }

  async exportToCSV(products: Product[]): Promise<string> {
    const headers = ['ID', 'Name', 'Price', 'Sales', 'Rating', 'Store', 'Platform', 'URL', 'Crawled At', 'Value Score'];
    const rows = products.map(product => [
      product.id,
      product.name,
      product.price,
      product.sales,
      product.rating,
      product.store,
      product.platform,
      product.url,
      product.crawledAt.toISOString(),
      product.valueScore || ''
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    return csvContent;
  }
}

export default new DataStorageService();