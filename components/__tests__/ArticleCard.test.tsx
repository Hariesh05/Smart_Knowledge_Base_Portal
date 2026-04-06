import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ArticleCard from '../ArticleCard';

describe('ArticleCard Component', () => {
  const mockArticle = {
    id: 1,
    title: 'Test Article',
    content: 'This is a test article',
    category_name: 'General',
    author_name: 'John Doe',
    created_at: new Date().toISOString(),
  };

  it('renders article card with title', () => {
    render(<ArticleCard article={mockArticle} />);
    expect(screen.getByText('Test Article')).toBeInTheDocument();
  });

  it('renders article card with category', () => {
    render(<ArticleCard article={mockArticle} />);
    expect(screen.getByText('General')).toBeInTheDocument();
  });

  it('renders article card with author', () => {
    render(<ArticleCard article={mockArticle} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });
});
