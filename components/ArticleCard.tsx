
import React from 'react';
import { Link } from 'react-router-dom';
import { Article, UserRole } from '../types';

interface ArticleCardProps {
  article: Article;
  onEdit?: (article: Article) => void;
  onDelete?: (id: string | number) => void;
  canManage: boolean;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onEdit, onDelete, canManage }) => {
  return (
    <>
      <div className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-all flex flex-col h-full group">
        <div className="flex items-start justify-between mb-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
            {article.category_name}
          </span>
          {canManage && (
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onEdit?.(article)}
                className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-md hover:bg-indigo-50"
                title="Edit"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => onDelete?.(article.id)}
                className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50"
                title="Delete"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          )}
        </div>
        <h2 className="text-xl font-bold mb-2">
          <Link to={`/articles/${article.id}`} className="hover:underline text-indigo-700">
            {article.title}
          </Link>
        </h2>
        <div className="text-slate-600 mb-4 line-clamp-3">{article.content}</div>
      </div>
    </>
  );
};

export default ArticleCard;
