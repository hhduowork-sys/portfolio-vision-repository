# DevAura Vision Portal

## Overview
A modern React-based portfolio website with a full backend admin panel built with Express.js, Supabase database, and Cloudinary for image storage.

## Tech Stack

### Frontend
- **Framework**: React 18.3.1
- **Build Tool**: Vite 5.4.19
- **Language**: TypeScript
- **UI Components**: shadcn-ui (Radix UI primitives)
- **Styling**: Tailwind CSS with animations
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **State Management**: TanStack React Query
- **Forms**: React Hook Form with Zod validation

### Backend
- **Runtime**: Node.js with Express.js
- **Database**: Supabase (PostgreSQL)
- **File Storage**: Cloudinary
- **Authentication**: JWT tokens
- **Security**: Helmet, CORS, Rate limiting

## Project Structure
```
├── server/                  # Backend Express server
│   ├── config/              # Configuration files
│   │   ├── supabase.js      # Supabase client
│   │   └── cloudinary.js    # Cloudinary configuration
│   ├── middleware/          # Express middleware
│   │   ├── auth.js          # JWT authentication
│   │   ├── rateLimiter.js   # Rate limiting
│   │   └── validation.js    # Input validation
│   ├── routes/              # API routes
│   │   ├── public.js        # Public API endpoints
│   │   └── admin.js         # Protected admin endpoints
│   ├── database/            # Database schema
│   │   └── schema.sql       # Supabase SQL schema
│   └── index.js             # Express server entry point
├── src/                     # Frontend React application
│   ├── components/
│   │   ├── ui/              # shadcn-ui components
│   │   └── admin/           # Admin panel components
│   ├── pages/
│   │   ├── admin/           # Admin panel pages
│   │   └── ...              # Public pages
│   ├── lib/
│   │   ├── api.ts           # API client
│   │   └── utils.ts         # Utilities
│   └── hooks/               # Custom React hooks
```

## API Endpoints

### Public Endpoints
- `GET /api/projects` - Get all projects
- `GET /api/categories` - Get all categories
- `GET /api/services` - Get all services
- `GET /api/testimonials` - Get all testimonials
- `GET /api/hero-settings` - Get hero section settings
- `POST /api/contact` - Submit contact form

### Admin Endpoints (Protected)
- `POST /api/admin/login` - Admin login
- `GET /api/admin/verify` - Verify JWT token
- `POST/PUT/DELETE /api/admin/projects` - Manage projects
- `POST/PUT/DELETE /api/admin/categories` - Manage categories
- `POST/PUT/DELETE /api/admin/services` - Manage services
- `POST/PUT/DELETE /api/admin/testimonials` - Manage testimonials
- `PUT /api/admin/hero-settings` - Update hero settings
- `GET /api/admin/contact-messages` - Get contact messages
- `GET /api/admin/dashboard-stats` - Dashboard statistics

## Environment Variables Required

### Supabase
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_ANON_KEY` - Your Supabase anonymous key

### Cloudinary
- `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret

### Admin Authentication
- `ADMIN_EMAIL` - Admin email address
- `ADMIN_PASSWORD` - Admin password
- `JWT_SECRET` - Secret key for JWT tokens

## Development
- Frontend runs on port 5000 (required for Replit)
- Backend runs on port 3001 (proxied through Vite)
- Run `npm run dev` to start both frontend and backend

## Admin Panel Access
- URL: `/admin/login`
- The admin panel is completely separate from the public website
- No admin links visible on the public site

## Database Setup
Run the SQL in `server/database/schema.sql` in your Supabase SQL Editor to create all required tables.

## Deployment
- **Type**: Autoscale
- **Build**: `npm run build`
- **Run**: `npm run start`
- Frontend is served as static files from `dist/`
- Backend serves the API on port 5000

## Recent Changes (Nov 29, 2024)
- Built complete backend with Express.js
- Integrated Supabase for database
- Added Cloudinary for image uploads
- Implemented JWT authentication for admin
- Created full admin panel with CRUD operations
- Added API routes for all content types
- Connected frontend to backend APIs
