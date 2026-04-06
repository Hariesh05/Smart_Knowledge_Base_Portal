import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import * as api from '../services/api';
import { Article } from '../types';
import RecommendedArticles from '../components/RecommendedArticles';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    if (!id) return;
    api.getArticleById(id)
      .then(res => {
        setArticle(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Article not found.');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
  if (error) return <div className="text-red-500 text-center mt-8">{error}</div>;
  if (!article) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 bg-white rounded-xl shadow mt-8">
      <Link to="/dashboard" className="text-indigo-600 hover:underline text-sm mb-4 inline-block">&larr; Back to Articles</Link>
      <h1 className="text-3xl font-bold mb-2">{article.title}</h1>
      <div className="text-slate-500 mb-4">By {article.author_name || 'Unknown'} | {article.category_name}</div>
      <div className="prose max-w-none mb-6">{article.content}</div>
      {article.pdf_path && (
        <div className="mb-6">
          <a href={`/uploads/${article.pdf_path}`} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">View Attached PDF</a>
        </div>
      )}
      <RecommendedArticles articleId={article.id} />
    </div>
  );
};

export default ArticleDetail;
