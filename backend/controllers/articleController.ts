// Get recommended articles based on keywords in title
export const getRecommendedArticles = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    // 1. Get the article by id
    const [rows]: any = await pool.query('SELECT * FROM articles WHERE id = ?', [id]);
    if (!rows || rows.length === 0) {
      return res.status(404).json({ message: 'Article not found' });
    }
    const article = rows[0];
    // 2. Extract keywords from title (split by space, remove short words)
    const keywords = (article.title || '').split(/\s+/).filter((w: string) => w.length > 2);
    if (keywords.length === 0) {
      return res.json([]);
    }
    // 3. Build SQL for recommendations
    const likeClauses = keywords.map(() => 'title LIKE ?').join(' OR ');
    const likeParams = keywords.map((kw: string) => `%${kw}%`);
    // 4. Query for related articles, excluding current
    const [related]: any = await pool.query(
      `SELECT id, title FROM articles WHERE (${likeClauses}) AND id != ? LIMIT 5`,
      [...likeParams, id]
    );
    res.json(related);
  } catch (error) {
    next(error);
  }
};import { Request, Response, NextFunction } from 'express';
import { validationResult, body } from 'express-validator';
import pool from '../config/db';
import { AuthRequest } from '../middleware/authMiddleware';

export const articleValidationRules = [
  body('title').notEmpty().withMessage('Title is required').trim().isLength({ max: 255 }),
  body('content').notEmpty().withMessage('Content is required'),
  body('category_id').notEmpty().withMessage('Category ID is required').isInt()
];

export const getArticles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Pagination
    const page = parseInt((req.query.page as string) || '1', 10);
    const limit = parseInt((req.query.limit as string) || '10', 10);
    const offset = (page - 1) * limit;

    const [rows]: any = await pool.query(`
      SELECT a.*, c.category_name, u.name as author_name 
      FROM articles a 
      LEFT JOIN categories c ON a.category_id = c.id 
      LEFT JOIN users u ON a.user_id = u.id
      ORDER BY a.created_at DESC
      LIMIT ? OFFSET ?
    `, [limit, offset]);

    // total count
    const [countRows]: any = await pool.query('SELECT COUNT(*) as count FROM articles');
    const total = countRows[0]?.count || 0;
    const totalPages = Math.ceil(total / limit);

    res.json({ data: rows, meta: { total, totalPages, page, limit } });
  } catch (error) {
    next(error);
  }
};

export const searchArticles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const q = (req.query.q as string) || '';
    const page = parseInt((req.query.page as string) || '1', 10);
    const limit = parseInt((req.query.limit as string) || '10', 10);
    const offset = (page - 1) * limit;

    const like = `%${q}%`;
    const [rows]: any = await pool.query(
      `SELECT a.*, c.category_name, u.name as author_name FROM articles a
       LEFT JOIN categories c ON a.category_id = c.id
       LEFT JOIN users u ON a.user_id = u.id
       WHERE a.title LIKE ? OR a.content LIKE ?
       ORDER BY a.created_at DESC LIMIT ? OFFSET ?`,
      [like, like, limit, offset]
    );

    const [countRows]: any = await pool.query(
      `SELECT COUNT(*) as count FROM articles WHERE title LIKE ? OR content LIKE ?`,
      [like, like]
    );
    const total = countRows[0]?.count || 0;
    const totalPages = Math.ceil(total / limit);

    res.json({ data: rows, meta: { total, totalPages, page, limit } });
  } catch (error) {
    next(error);
  }
};

export const filterArticles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category, author, from, to } = req.query as any;
    const page = parseInt((req.query.page as string) || '1', 10);
    const limit = parseInt((req.query.limit as string) || '10', 10);
    const offset = (page - 1) * limit;

    const conditions: string[] = [];
    const params: any[] = [];

    if (category) {
      conditions.push('a.category_id = ?');
      params.push(category);
    }
    if (author) {
      conditions.push('u.name = ?');
      params.push(author);
    }
    if (from) {
      conditions.push('date(a.created_at) >= date(?)');
      params.push(from);
    }
    if (to) {
      conditions.push('date(a.created_at) <= date(?)');
      params.push(to);
    }

    const where = conditions.length ? ('WHERE ' + conditions.join(' AND ')) : '';

    const [rows]: any = await pool.query(
      `SELECT a.*, c.category_name, u.name as author_name FROM articles a
       LEFT JOIN categories c ON a.category_id = c.id
       LEFT JOIN users u ON a.user_id = u.id
       ${where}
       ORDER BY a.created_at DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    const countSql = `SELECT COUNT(*) as count FROM articles a LEFT JOIN users u ON a.user_id = u.id ${where}`;
    const [countRows]: any = await pool.query(countSql, params);
    const total = countRows[0]?.count || 0;
    const totalPages = Math.ceil(total / limit);

    res.json({ data: rows, meta: { total, totalPages, page, limit } });
  } catch (error) {
    next(error);
  }
};

export const getArticleById = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const [rows]: any = await pool.query(`
      SELECT a.*, c.category_name, u.name as author_name 
      FROM articles a 
      LEFT JOIN categories c ON a.category_id = c.id 
      LEFT JOIN users u ON a.user_id = u.id
      WHERE a.id = ?
    `, [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Article not found' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
};

export const createArticle = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { title, content, category_id } = req.body;
  const user_id = req.user?.id;
  let pdf_path = null;
  if (req.file) {
    pdf_path = req.file.filename;
  }

  try {
    const [result]: any = await pool.query(
      'INSERT INTO articles (title, content, category_id, user_id, pdf_path) VALUES (?, ?, ?, ?, ?)',
      [title, content, category_id, user_id, pdf_path]
    );
    res.status(201).json({ id: result.insertId, title, content, category_id, user_id, pdf_path });
  } catch (error) {
    next(error);
  }
};

export const updateArticle = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { id } = req.params;
  const { title, content, category_id } = req.body;
  const user_id = req.user?.id;
  const user_role = req.user?.role;

  try {
    const [rows]: any = await pool.query('SELECT * FROM articles WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Article not found' });
    }

    const article = rows[0];
    if (article.user_id !== user_id && user_role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden: You can only edit your own articles' });
    }

    await pool.query(
      'UPDATE articles SET title = ?, content = ?, category_id = ? WHERE id = ?',
      [title, content, category_id, id]
    );
    
    res.json({ id, title, content, category_id });
  } catch (error) {
    next(error);
  }
};

export const deleteArticle = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const user_id = req.user?.id;
  const user_role = req.user?.role;

  try {
    const [rows]: any = await pool.query('SELECT * FROM articles WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Article not found' });
    }

    const article = rows[0];
    if (article.user_id !== user_id && user_role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden: You can only delete your own articles' });
    }

    await pool.query('DELETE FROM articles WHERE id = ?', [id]);
    res.json({ message: 'Article deleted successfully' });
  } catch (error) {
    next(error);
  }
};
