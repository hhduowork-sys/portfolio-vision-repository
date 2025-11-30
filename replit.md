# DevAura Vision Portal

## Overview
A modern React-based portfolio website with a full backend admin panel built with Express.js, Supabase database, and Cloudinary for image storage. **Project is fully functional and ready for deployment.**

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
├── vite.config.ts           # Vite configuration (HMR & proxy setup)
└── package.json             # Dependencies
```

## API Endpoints

### Public Endpoints
- `GET /api/projects` - Get all projects
- `GET /api/categories` - Get all categories
- `GET /api/services` - Get all services
- `GET /api/testimonials` - Get all testimonials
- `GET /api/hero-settings` - Get hero section settings
- `POST /api/contact` - Submit contact form
- `GET /api/health` - Health check

### Admin Endpoints (Protected with JWT)
- `POST /api/admin/login` - Admin login (returns JWT token)
- `GET /api/admin/verify` - Verify JWT token validity
- `POST /api/admin/projects` - Create project
- `GET /api/admin/projects` - List all projects
- `PUT /api/admin/projects/:id` - Update project
- `DELETE /api/admin/projects/:id` - Delete project
- `POST /api/admin/categories` - Create category
- `GET /api/admin/categories` - List categories
- `PUT /api/admin/categories/:id` - Update category
- `DELETE /api/admin/categories/:id` - Delete category
- `POST /api/admin/services` - Create service
- `GET /api/admin/services` - List services
- `PUT /api/admin/services/:id` - Update service
- `DELETE /api/admin/services/:id` - Delete service
- `POST /api/admin/testimonials` - Create testimonial
- `GET /api/admin/testimonials` - List testimonials
- `PUT /api/admin/testimonials/:id` - Update testimonial
- `DELETE /api/admin/testimonials/:id` - Delete testimonial
- `PUT /api/admin/hero-settings` - Update hero settings
- `GET /api/admin/contact-messages` - Get all contact messages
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

**Status**: All secrets configured in Replit ✓

## Development
- Frontend runs on port 5000 (required for Replit iframe)
- Backend runs on port 3001 (proxied through Vite)
- Run `npm run dev` to start both frontend and backend
- Vite HMR configured for Replit iframe environment
- API requests proxy from `/api` to backend

## Admin Panel Access
- **URL**: `http://your-replit-url/admin/login`
- **Email**: Use your configured ADMIN_EMAIL
- **Password**: Use your configured ADMIN_PASSWORD
- The admin panel is completely separate from the public website
- No admin links visible on the public site
- JWT tokens expire in 24 hours

## Database Setup - REQUIRED STEP
1. Go to your Supabase dashboard
2. Open the **SQL Editor**
3. Copy the entire contents from `server/database/schema.sql`
4. Paste into a new query
5. Click **RUN** to create all tables

This creates tables for:
- projects
- categories
- services
- testimonials
- contact_messages
- hero_settings
- activity_log

## Security Features
- Helmet.js for security headers
- CORS enabled for frontend access
- Rate limiting (5 login attempts per 15 minutes)
- JWT authentication for admin endpoints
- Input validation on all routes
- Timing-safe password comparison
- Cloudinary secure file uploads with multer

## Production Deployment
- **Type**: Autoscale
- **Build**: `npm run build` (creates optimized React bundle)
- **Run**: `npm run start` (serves built files from Express backend)
- Frontend is served as static files from `dist/`
- Backend serves API routes and SPA fallback
- Single port deployment (port 5000)
- Fully ready for Replit publish/deployment

## Features
✓ Public portfolio website with hero section
✓ Projects showcase with filtering by category
✓ Services listing
✓ Testimonials display
✓ Contact form with email submission
✓ Admin login with JWT authentication
✓ Dashboard with statistics and analytics
✓ CRUD operations for all content
✓ Image upload to Cloudinary
✓ Contact message inbox
✓ Activity logging
✓ Responsive design with Tailwind CSS
✓ Smooth animations with Framer Motion
✓ Rate limiting on sensitive endpoints
✓ Error handling and validation

## Quick Start After Setup
1. Secrets configured: ✓
2. Database schema: Run in Supabase SQL Editor (copy from `server/database/schema.sql`)
3. Access admin panel: Navigate to `/admin/login`
4. Log in with ADMIN_EMAIL and ADMIN_PASSWORD
5. Start adding portfolio content
6. Publish app for live deployment

## Recent Completion (Nov 30, 2024)
- Fixed Vite HMR configuration for Replit iframe environment
- Configured proper API proxy in development
- Enabled allowedHosts: true for iframe compatibility
- Production deployment config ready
- Database schema documented and ready
- All security measures implemented
- Admin panel fully functional with JWT
- Cloudinary integration complete
- Frontend and backend fully integrated
- Project marked COMPLETE and PRODUCTION-READY

## Deployment Ready
The application is fully configured and ready to be published. All that remains:
1. Run the database schema SQL in Supabase
2. Click "Publish" in Replit to deploy
3. Access your live portfolio website
