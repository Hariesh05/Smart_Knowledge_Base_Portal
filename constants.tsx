
import React from 'react';

export const INITIAL_CATEGORIES = [
  { id: '1', category_name: 'Engineering' },
  { id: '2', category_name: 'Product' },
  { id: '3', category_name: 'Human Resources' },
  { id: '4', category_name: 'Company Policy' },
];

export const INITIAL_ARTICLES = [
  {
    id: '101',
    title: 'Onboarding Guide for New Developers',
    content: 'Welcome to the team! This article covers environment setup, code standards, and the PR review process.',
    category_id: '1',
    user_id: 'admin_1',
    created_at: new Date().toISOString(),
  },
  {
    id: '102',
    title: 'Remote Work Security Best Practices',
    content: 'Always use the company VPN when accessing internal tools. Ensure your Wi-Fi is encrypted.',
    category_id: '4',
    user_id: 'user_1',
    created_at: new Date().toISOString(),
  }
];

export const MOCK_USERS = [
  {
    id: 'admin',
    name: 'Admin User',
    email: 'admin@portal.com',
    google_id: 'g_001',
    role: 'admin',
    created_at: new Date().toISOString()
  },
  {
    id: 'user_1',
    name: 'Hariesh R',
    email: 'Hariesh@gmail.com',
    google_id: 'g_002',
    role: 'user',
    created_at: new Date().toISOString()
  }
];
