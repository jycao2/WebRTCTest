import { Product } from '../utils/types';

class DataProcessingService {
  // Clean and normalize product data
  cleanData(products: Product[]): Product[] {
    return products.map(product => ({
      ...product,
      name: product.name.trim(),
      price: Number(product.price),
      sales: Number(product.sales),
      rating: Number(product.rating),
      store: product.store.trim()
    })).filter(product => {
      // Remove invalid products
      return product.price > 0 && product.name.length > 0;
    });
  }

  // Deduplicate products based on name and platform
  deduplicateData(products: Product[]): Product[] {
    const uniqueProducts = new Map<string, Product>();

    products.forEach(product => {
      const key = `${product.name}-${product.platform}`;
      if (!uniqueProducts.has(key)) {
        uniqueProducts.set(key, product);
      }
    });

    return Array.from(uniqueProducts.values());
  }

  // Calculate value-for-money score
  calculateValueScore(products: Product[]): Product[] {
    // Normalize sales and rating to 0-1 scale
    const maxSales = Math.max(...products.map(p => p.sales));
    const minPrice = Math.min(...products.map(p => p.price));

    return products.map(product => {
      // Value score = (rating * 0.5) + (normalized sales * 0.3) + (price advantage * 0.2)
      const normalizedSales = product.sales / maxSales;
      const priceAdvantage = minPrice / product.price;
      const valueScore = (product.rating / 5 * 0.5) + (normalizedSales * 0.3) + (priceAdvantage * 0.2);

      return {
        ...product,
        valueScore: parseFloat(valueScore.toFixed(2))
      };
    });
  }

  // Sort products by specified field
  sortProducts(products: Product[], sortBy: string): Product[] {
    return [...products].sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'sales':
          return b.sales - a.sales;
        case 'rating':
          return b.rating - a.rating;
        case 'value':
          return (b.valueScore || 0) - (a.valueScore || 0);
        default:
          return 0;
      }
    });
  }

  // Process data pipeline
  processData(products: Product[]): Product[] {
    let processed = this.cleanData(products);
    processed = this.deduplicateData(processed);
    processed = this.calculateValueScore(processed);
    return processed;
  }
}

export default new DataProcessingService();