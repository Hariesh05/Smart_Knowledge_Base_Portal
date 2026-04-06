# API Testing Guide

You can test the API using Postman, Thunder Client, or `curl`.

## Authentication

### Login
**POST** `/api/auth/login`
**Body:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```
**Response:** Returns `token` and `user` object.

### Get Current User
**GET** `/api/auth/me`
**Headers:** `Authorization: Bearer <token>`

---

## Articles

### Get All Articles
**GET** `/api/articles`

### Create Article
**POST** `/api/articles`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```json
{
  "title": "React Basics",
  "content": "Introduction to React and its core concepts.",
  "category_id": 1
}
```

### Update Article
**PUT** `/api/articles/:id`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```json
{
  "title": "Advanced React",
  "content": "Deep dive into React hooks and performance.",
  "category_id": 1
}
```

### Delete Article
**DELETE** `/api/articles/:id`
**Headers:** `Authorization: Bearer <token>`

---

## Categories

### Get All Categories
**GET** `/api/categories`

### Create Category (Admin Only)
**POST** `/api/categories`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```json
{
  "category_name": "Engineering"
}
```

---

## Users (Admin Only)

### Get All Users
**GET** `/api/auth/users`
**Headers:** `Authorization: Bearer <token>`
