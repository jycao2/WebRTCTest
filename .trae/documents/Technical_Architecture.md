## 1. Architecture Design
```mermaid
flowchart TD
    subgraph Frontend
        A[React UI] --> B[Search Interface]
        B --> C[Result Display]
        C --> D[Visualization Components]
    end
    
    subgraph Backend
        E[Express Server] --> F[Crawling Engine]
        F --> G[Data Processing]
        G --> H[Analysis Module]
        H --> I[API Endpoints]
    end
    
    subgraph Data
        J[Sample Dataset] --> K[Processed Data]
        K --> L[Export Files]
    end
    
    subgraph External Services
        M[JD.com API]
        N[Taobao API]
        O[Pinduoduo API]
    end
    
    A --> I
    I --> F
    F --> M
    F --> N
    F --> O
    F --> G
    G --> J
    J --> H
    H --> K
    K --> C
    K --> L
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite + recharts (for visualization)
- Initialization Tool: vite-init
- Backend: Express@4 + Node.js
- Database: In-memory storage with file system persistence (JSON/CSV)
- Crawling: Puppeteer (headless browser) + Cheerio (HTML parsing)
- Visualization: Recharts (React charting library)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with search interface and sample data |
| /compare | Detailed product comparison page |
| /api/crawl | Endpoint for initiating crawling process |
| /api/data | Endpoint for retrieving processed data |
| /api/export | Endpoint for exporting data as CSV/JSON |

## 4. API Definitions
### 4.1 Crawl API
- **Endpoint**: POST /api/crawl
- **Request Body**:
  ```typescript
  {
    keyword: string;
    platforms: string[]; // ['jd', 'taobao', 'pinduoduo']
    limit?: number; // Optional, default: 10
  }
  ```
- **Response**:
  ```typescript
  {
    success: boolean;
    data?: Product[];
    error?: string;
  }
  ```

### 4.2 Data API
- **Endpoint**: GET /api/data
- **Query Parameters**:
  - keyword: string (optional)
  - platform: string (optional)
  - sort: string (optional, 'price', 'sales', 'rating')
- **Response**:
  ```typescript
  {
    success: boolean;
    data: Product[];
    error?: string;
  }
  ```

### 4.3 Export API
- **Endpoint**: GET /api/export
- **Query Parameters**:
  - format: string ('csv' or 'json')
  - keyword: string (optional)
- **Response**:
  - File download (CSV or JSON)

## 5. Server Architecture Diagram
```mermaid
flowchart TD
    A[API Routes] --> B[Crawling Controller]
    B --> C[Crawling Service]
    C --> D[Platform Scrapers]
    D --> E[Data Cleaning Service]
    E --> F[Analysis Service]
    F --> G[Data Storage]
    A --> H[Data Controller]
    H --> F
    A --> I[Export Controller]
    I --> F
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    PRODUCT {
        string id
        string name
        number price
        number sales
        number rating
        string store
        string platform
        string url
        string image
        date crawledAt
    }
```

### 6.2 Data Definition
```typescript
interface Product {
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
```

### 6.3 Sample Dataset
```json
[
  {
    "id": "jd-1",
    "name": "Apple iPhone 15 Pro",
    "price": 7999,
    "sales": 12500,
    "rating": 4.8,
    "store": "Apple Official Store",
    "platform": "jd",
    "url": "https://jd.com/iphone15",
    "image": "https://example.com/iphone15.jpg",
    "crawledAt": "2026-04-10T00:00:00Z"
  },
  {
    "id": "taobao-1",
    "name": "Apple iPhone 15 Pro",
    "price": 7899,
    "sales": 8900,
    "rating": 4.7,
    "store": "Taobao Apple Store",
    "platform": "taobao",
    "url": "https://taobao.com/iphone15",
    "image": "https://example.com/iphone15_taobao.jpg",
    "crawledAt": "2026-04-10T00:00:00Z"
  },
  {
    "id": "pinduoduo-1",
    "name": "Apple iPhone 15 Pro",
    "price": 7799,
    "sales": 6500,
    "rating": 4.6,
    "store": "Pinduoduo Apple Store",
    "platform": "pinduoduo",
    "url": "https://pinduoduo.com/iphone15",
    "image": "https://example.com/iphone15_pdd.jpg",
    "crawledAt": "2026-04-10T00:00:00Z"
  }
]
```