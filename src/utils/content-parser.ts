// Content parser utility để parse content.json thành pages array
export interface BookData {
  cover: {
    title: string;
    subtitle: string;
    slogan: string;
  };
  spreads: any[];
  back_cover: {
    website: string;
  };
}

export interface ParsedPage {
  id: number;
  type: string;
  data: any;
  isLeftPage?: boolean;
  isRightPage?: boolean;
}

export function parseContentToPages(bookData: BookData): ParsedPage[] {
  const pages: ParsedPage[] = [];
  
  // Trang 1: Cover
  pages.push({
    id: 1,
    type: 'cover',
    data: bookData.cover
  });

  // Parse spreads (mỗi spread có left_page và right_page)
  let pageId = 2;
  
  bookData.spreads.forEach((spread, spreadIndex) => {
    // Nếu là spread thường với left_page và right_page
    if (spread.left_page && spread.right_page) {
      pages.push({
        id: pageId++,
        type: spread.left_page.type,
        data: spread.left_page,
        isLeftPage: true
      });
      
      pages.push({
        id: pageId++,
        type: spread.right_page.type,
        data: spread.right_page,
        isRightPage: true
      });
    }
    // Nếu là spread đặc biệt (services, process, case_studies)
    else if (spread.spread_type) {
      // Xử lý case study đặc biệt - tách thành 2 trang
      if (spread.spread_type === 'case_study') {
        // Trang trái: Key visual
        pages.push({
          id: pageId++,
          type: 'case_study_visual',
          data: {
            ...spread,
            isLeftPage: true
          }
        });
        
        // Trang phải: Content (challenge, solution, results)
        pages.push({
          id: pageId++,
          type: 'case_study_content',
          data: {
            ...spread,
            isRightPage: true
          }
        });
      } else {
        // Các spread type khác (services, process, etc.)
        pages.push({
          id: pageId++,
          type: spread.spread_type,
          data: spread
        });
      }
    }
  });

  // Trang cuối: Back cover
  pages.push({
    id: pageId,
    type: 'back_cover',
    data: bookData.back_cover
  });

  console.log('📖 Total pages parsed:', pages.length);
  console.log('📊 Page breakdown:', pages.map(p => `${p.id}: ${p.type}`));
  
  return pages;
}

export async function loadBookData(): Promise<BookData> {
  // Default to localhost if the API URL is not set in environment variables
  const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';
  
  // Assuming you have a single "Lookbook" entry in Strapi.
  // Use populate=* to fetch all related data (spreads, pages, etc.)
  const API_ENDPOINT = `${STRAPI_API_URL}/api/lookbooks?populate=deep`;

  try {
    const response = await fetch(API_ENDPOINT);
    if (!response.ok) {
      throw new Error(`Failed to fetch from Strapi: ${response.statusText}`);
    }
    const strapiData = await response.json();
    
    // Strapi API returns data in a nested structure.
    // We need to extract the attributes of the first entry.
    if (strapiData.data && strapiData.data.length > 0) {
      return strapiData.data.attributes as BookData;
    } else {
      throw new Error('No lookbook data found in Strapi response.');
    }
    
  } catch (error) {
    console.error('Failed to load book data from Strapi:', error);
    throw error;
  }
}