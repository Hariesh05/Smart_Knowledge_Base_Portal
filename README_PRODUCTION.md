# Smart Knowledge Base Portal

## Project Overview

A full-stack web application for managing and sharing knowledge articles with role-based access control, advanced search, and recommendations.

### Features

✅ **Authentication**
- Email/Password login & signup
- Google OAuth integration
- JWT-based authentication

✅ **Role-Based Access Control**
- Admin: Full control over articles and users
- User: Create and manage own articles

✅ **Article Management**
- Create, read, update, delete articles
- File uploads (PDF support)
- Category organization

✅ **Advanced Features**
- Search articles by title/content
- Filter by category, author, date
- Pagination support
- Smart recommendations
- Responsive UI with animations

✅ **Production Ready**
- Error handling & validation
- Rate limiting
- Security middleware (Helmet, CORS)
- Comprehensive API documentation (Swagger)
- Test coverage
- Environment configuration

---

## Tech Stack

### Frontend
- React 18 + Vite
- React Router DOM
- Axios (HTTP client)
- Tailwind CSS (styling)
- React Toastify (notifications)
- Framer Motion (animations)

### Backend
- Node.js + Express.js
- SQLite (database)
- JWT & Passport (authentication)
- Express Validator (input validation)
- Swagger UI (API documentation)

### Testing & DevOps
- Jest & Supertest (backend tests)
- React Testing Library (frontend tests)
- ESLint & TypeScript (code quality)

---

## Project Structure

```
.
├── backend/
│   ├── config/              # Database configuration
│   ├── controllers/         # Route handlers
│   ├── middleware/          # Auth, error handling, validation
│   ├── routes/              # API endpoints
│   ├── __tests__/           # Backend tests
│   └── swagger.ts           # API documentation
├── components/              # Reusable React components
│   ├── ArticleCard.tsx
│   ├── Navbar.tsx
│   ├── Loader.tsx
│   ├── Pagination.tsx
│   ├── SearchBar.tsx
│   ├── Toast.tsx
│   └── Modal.tsx
├── pages/                   # Page components
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── UserDashboard.tsx
│   ├── AdminDashboard.tsx
│   └── ArticleDetail.tsx
├── services/
│   └── api.ts               # API client
├── App.tsx                  # Main app component
├── server.ts                # Express server entry
├── jest.config.js           # Jest configuration
├── vite.config.ts           # Vite configuration
├── .env                     # Environment variables
└── package.json             # Dependencies
```

---

## Installation & Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### 1. Clone and Install

```bash
cd smart-knowledge-base-portal-2
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and update:

```bash
# Backend
PORT=3000
JWT_SECRET=your-super-secret-key-change-this

# Google OAuth
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret

# Frontend
VITE_API_URL=http://localhost:3000/api
```

### 3. Initialize Database

```bash
npm run seed
```

This creates tables and populates sample data.

### 4. Start Development Server

```bash
npm run dev
```

App runs at `http://localhost:3000`

---

## Usage

### Admin User
- Email: `admin@example.com`
- Password: `password123`

Or create your own using email signup.

### User Signup
- Click "Create an account"
- Enter name, email, password
- Automatically redirected to dashboard

### Google Sign-In
- Click "Sign in with Google"
- Authenticate with Google account
- User auto-created if new

---

## API Documentation

Access Swagger UI at `http://localhost:3000/api-docs`

### Key Endpoints

#### Articles
- `GET /api/articles` - List articles (paginated)
- `GET /api/articles/search?q=keyword` - Search
- `GET /api/articles/filter?category=1` - Filter
- `POST /api/articles` - Create (requires auth)
- `PUT /api/articles/:id` - Update (requires auth)
- `DELETE /api/articles/:id` - Delete (requires auth)
- `GET /api/articles/:id/recommendations` - Get recommendations

#### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `GET /api/auth/me` - Get current user (requires auth)

---

## Testing

### Run Backend Tests

```bash
npm test
```

### Run Frontend Tests

```bash
npm test -- components/__tests__
```

### Coverage Report

```bash
npm test -- --coverage
```

---

## Performance Optimizations

✅ Database indexes on frequently queried columns
✅ Frontend lazy loading with React.lazy() & Suspense
✅ useMemo & useCallback for performance
✅ Pagination to limit data transfer
✅ Rate limiting on backend (200 requests/15 min)

---

## Security Features

✅ JWT authentication
✅ Role-based access control
✅ Input validation & sanitization
✅ Helmet middleware (security headers)
✅ CORS configuration
✅ Rate limiting
✅ Password hashing with bcryptjs

---

## Deployment

### Backend Deployment (Render)

1. Create Render account at https://render.com
2. Connect GitHub repository
3. Create new Web Service
4. Set environment variables
5. Deploy with `npm run build && npm run dev`

### Frontend Deployment (Vercel)

1. Create Vercel account at https://vercel.com
2. Import GitHub repository
3. Set `VITE_API_URL` environment variable
4. Deploy automatically

---

## Troubleshooting

### Port Already in Use
```bash
npx kill-port 3000
```

### Database Error
```bash
npm run seed
```

### Google OAuth Not Working
- Verify redirect URI matches: `http://localhost:3000/api/auth/google/callback`
- Ensure Google account is added as Test User
- Regenerate credentials if needed

---

## Production Build

### Build Frontend
```bash
npm run build
```

Output in `dist/` directory.

### Production Server
```bash
NODE_ENV=production npm run dev
```

---

## File Uploads

Uploaded files (PDFs) are stored in `uploads/` directory.

To download: Access via `http://localhost:3000/uploads/filename.pdf`

---

## Support

For issues or questions, check `tests.md` for documentation.

---

## License

This project is developed for educational purposes.
