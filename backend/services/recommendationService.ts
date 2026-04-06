import pool from '../config/db.ts';

interface RecommendationScore {
  id: number;
  title: string;
  score: number;
  category_id: number;
  category_name: string;
}

export const getSmartRecommendations = async (articleId: number): Promise<RecommendationScore[]> => {
  try {
    // Get the article
    const [articleRows]: any = await pool.query(
      `SELECT a.*, c.category_name FROM articles a 
       LEFT JOIN categories c ON a.category_id = c.id 
       WHERE a.id = ?`,
      [articleId]
    );

    if (!articleRows || articleRows.length === 0) {
      return [];
    }

    const article = articleRows[0];
    const keywords = (article.title || '').split(/\s+/).filter((w: string) => w.length > 2);
    
    if (keywords.length === 0) {
      return [];
    }

    // Get all other articles
    const [allArticles]: any = await pool.query(
      `SELECT a.id, a.title, a.category_id, c.category_name FROM articles a 
       LEFT JOIN categories c ON a.category_id = c.id 
       WHERE a.id != ? LIMIT 100`,
      [articleId]
    );

    // Score each article
    interface ScoredArticle extends RecommendationScore {
      score: number;
    }
    
    const scored: ScoredArticle[] = allArticles.map((candidate: any) => {
      let score = 0;

      // Keyword match scoring (0-50 points)
      keywords.forEach((keyword: string) => {
        if (candidate.title.toLowerCase().includes(keyword.toLowerCase())) {
          score += 15;
        }
      });

      // Category similarity (0-30 points)
      if (candidate.category_id === article.category_id) {
        score += 30;
      }

      return { ...candidate, score };
    });

    // Sort by score and return top 5
    return scored
      .sort((a: ScoredArticle, b: ScoredArticle) => b.score - a.score)
      .filter((a: ScoredArticle) => a.score > 0)
      .slice(0, 5);
  } catch (error) {
    console.error('Recommendation error:', error);
    return [];
  }
};
