import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface RecommendedArticlesProps {
  articleId: string | number;
}

interface Recommendation {
  id: string | number;
  title: string;
}

const RecommendedArticles: React.FC<RecommendedArticlesProps> = ({ articleId }) => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    axios.get(`/api/articles/${articleId}/recommendations`)
      .then(res => {
        setRecommendations(res.data);
        setLoading(false);
      })
      .catch(err => {
        if (err.response && err.response.status === 404) {
          setError('Article not found.');
        } else {
          setError('Failed to fetch recommendations.');
        }
        setLoading(false);
      });
  }, [articleId]);

  if (loading) return <div className="mt-8">Loading recommendations...</div>;
  if (error) return <div className="mt-8 text-red-500">{error}</div>;
  if (!recommendations.length) return <div className="mt-8 text-slate-500">No recommendations found.</div>;

  return (
    <div className="mt-8">
      <h3 className="text-lg font-bold mb-3">Recommended Articles</h3>
      <ul className="space-y-2">
        {recommendations.map(rec => (
          <li key={rec.id}>
            <a href={`/articles/${rec.id}`} className="text-indigo-600 hover:underline">
              {rec.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecommendedArticles;
