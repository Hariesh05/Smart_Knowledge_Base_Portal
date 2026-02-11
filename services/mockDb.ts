
import { Article, Category, User, UserRole } from '../types';
import { INITIAL_ARTICLES, INITIAL_CATEGORIES, MOCK_USERS } from '../constants';

class MockDatabase {
  private static STORAGE_KEYS = {
    ARTICLES: 'kb_articles',
    CATEGORIES: 'kb_categories',
    USERS: 'kb_users'
  };

  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(MockDatabase.STORAGE_KEYS.USERS)) {
      localStorage.setItem(MockDatabase.STORAGE_KEYS.USERS, JSON.stringify(MOCK_USERS));
    }
    if (!localStorage.getItem(MockDatabase.STORAGE_KEYS.CATEGORIES)) {
      localStorage.setItem(MockDatabase.STORAGE_KEYS.CATEGORIES, JSON.stringify(INITIAL_CATEGORIES));
    }
    if (!localStorage.getItem(MockDatabase.STORAGE_KEYS.ARTICLES)) {
      localStorage.setItem(MockDatabase.STORAGE_KEYS.ARTICLES, JSON.stringify(INITIAL_ARTICLES));
    }
  }

  // --- Users ---
  getUsers(): User[] {
    return JSON.parse(localStorage.getItem(MockDatabase.STORAGE_KEYS.USERS) || '[]');
  }

  findOrCreateUser(profile: Partial<User>): User {
    const users = this.getUsers();
    let user = users.find(u => u.email === profile.email);
    if (!user) {
      user = {
        id: Math.random().toString(36).substr(2, 9),
        name: profile.name || 'Anonymous',
        email: profile.email || '',
        google_id: profile.google_id || '',
        role: UserRole.USER,
        created_at: new Date().toISOString()
      };
      users.push(user);
      localStorage.setItem(MockDatabase.STORAGE_KEYS.USERS, JSON.stringify(users));
    }
    return user;
  }

  // --- Categories ---
  getCategories(): Category[] {
    return JSON.parse(localStorage.getItem(MockDatabase.STORAGE_KEYS.CATEGORIES) || '[]');
  }

  addCategory(name: string) {
    const categories = this.getCategories();
    const newCat = { id: Math.random().toString(36).substr(2, 9), category_name: name };
    categories.push(newCat);
    localStorage.setItem(MockDatabase.STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    return newCat;
  }

  deleteCategory(id: string) {
    const categories = this.getCategories().filter(c => c.id !== id);
    localStorage.setItem(MockDatabase.STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  }

  // --- Articles ---
  getArticles(): Article[] {
    const articles: Article[] = JSON.parse(localStorage.getItem(MockDatabase.STORAGE_KEYS.ARTICLES) || '[]');
    const users = this.getUsers();
    const categories = this.getCategories();
    
    return articles.map(art => ({
      ...art,
      author_name: users.find(u => u.id === art.user_id)?.name || 'Unknown',
      category_name: categories.find(c => c.id === art.category_id)?.category_name || 'Uncategorized'
    }));
  }

  saveArticle(article: Partial<Article>): Article {
    const articles = JSON.parse(localStorage.getItem(MockDatabase.STORAGE_KEYS.ARTICLES) || '[]');
    const newArticle = {
      ...article,
      id: article.id || Math.random().toString(36).substr(2, 9),
      created_at: article.created_at || new Date().toISOString()
    } as Article;

    const existingIndex = articles.findIndex((a: Article) => a.id === newArticle.id);
    if (existingIndex > -1) {
      articles[existingIndex] = newArticle;
    } else {
      articles.push(newArticle);
    }
    
    localStorage.setItem(MockDatabase.STORAGE_KEYS.ARTICLES, JSON.stringify(articles));
    return newArticle;
  }

  deleteArticle(id: string) {
    const articles = JSON.parse(localStorage.getItem(MockDatabase.STORAGE_KEYS.ARTICLES) || '[]')
      .filter((a: Article) => a.id !== id);
    localStorage.setItem(MockDatabase.STORAGE_KEYS.ARTICLES, JSON.stringify(articles));
  }
}

export const db = new MockDatabase();
