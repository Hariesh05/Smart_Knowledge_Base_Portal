
import express from 'express';
import multer from 'multer';
import path from 'path';
import { getArticles, getArticleById, createArticle, updateArticle, deleteArticle, articleValidationRules, getRecommendedArticles, searchArticles, filterArticles } from '../controllers/articleController';
import { authMiddleware } from '../middleware/authMiddleware';

// Multer setup for PDF uploads
const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, path.resolve('uploads'));
	},
	filename: function (req, file, cb) {
		const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
		cb(null, uniqueSuffix + '-' + file.originalname);
	}
});
const upload = multer({
	storage,
	fileFilter: (req, file, cb) => {
		if (file.mimetype === 'application/pdf') {
			cb(null, true);
		} else {
			cb(new Error('Only PDF files are allowed!'));
		}
	}
});

const router = express.Router();

router.get('/search', searchArticles);
router.get('/filter', filterArticles);
router.get('/', getArticles);
router.get('/:id/recommendations', getRecommendedArticles);
router.get('/:id', getArticleById);
router.post('/', authMiddleware, upload.single('pdf'), articleValidationRules, createArticle);
router.put('/:id', authMiddleware, articleValidationRules, updateArticle);
router.delete('/:id', authMiddleware, deleteArticle);

export default router;
