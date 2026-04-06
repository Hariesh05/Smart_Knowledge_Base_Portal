import { Request, Response, NextFunction } from 'express';
import pool from '../config/db';

export const getCategories = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const [rows]: any = await pool.query('SELECT * FROM categories');
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
  const { category_name } = req.body;
  try {
    const [result]: any = await pool.query('INSERT INTO categories (category_name) VALUES (?)', [category_name]);
    res.status(201).json({ id: result.insertId, category_name });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM categories WHERE id = ?', [id]);
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    next(error);
  }
};
