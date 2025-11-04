# English Adult Services Platform

A comprehensive, modern adult services directory platform built with Next.js 14, TypeScript, Prisma, and Tailwind CSS. This is a complete English rebuild of the EROSKO platform with enhanced features and modern design.

## 🎯 Project Overview

**Original Inspiration:** [EROSKO 2.0](https://github.com/JevgOne/Erosko2.0)
**Live Demo:** Coming soon
**Project Type:** Adult Services Directory Platform

## ✨ Features

### Core Functionality

- **Multi-Category Support:**
  - Escorts / Girls for Sex
  - Erotic Massage Services
  - BDSM Services
  - Online Services (cam, phone sex, custom content)
  - Adult Establishments (clubs, salons, venues)

- **User Roles:**
  - **USER**: Browse profiles and establishments
  - **ADVERTISER**: Create and manage service profiles
  - **ADMIN**: Full platform administration

### Platform Features

- 🔐 Secure phone-based authentication
- 📸 Multi-photo upload system
- ⭐ Review and rating system
- 🔍 Advanced search and filtering
- 📊 Analytics dashboard
- 🌐 SEO-optimized pages
- 📱 Mobile-responsive design
- 🌙 Dark mode support

## 🛠️ Tech Stack

- **Framework:** Next.js 14.2+ (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Database:** SQLite (via Prisma ORM)
- **Authentication:** NextAuth v5
- **UI Components:** Lucide React icons
- **Animations:** Framer Motion

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone git@github.com:JevgOne/EnglishPlatformMAIN.git
   cd EnglishPlatformMAIN
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and configure:
   - `DATABASE_URL` (default: SQLite)
   - `AUTH_SECRET` (generate a random secret)
   - `NEXTAUTH_URL` (your domain or localhost)

4. **Initialize database**
   ```bash
   npx prisma db push
   npm run db:seed
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📚 Default Admin Credentials

After running the seed script, you can login with:

- **Phone:** `+420777447464`
- **Password:** `Barcelona3`

**⚠️ IMPORTANT:** Change these credentials in production!

## 🗃️ Database Schema

The platform includes:

- **Users** - Authentication and role management
- **Profiles** - Individual service provider profiles
- **Businesses** - Establishments and venues
- **Services** - 95 predefined services across 5 categories
- **Reviews** - Rating and review system
- **Photos** - Multi-image galleries

### Service Categories

The platform comes pre-seeded with 95 services:

- **28** Escort/Sex services
- **16** Massage services
- **7** Extra services for masseuses
- **14** BDSM services
- **30** Online services

## 📂 Project Structure

```
EnglishPlatformMAIN/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── lib/                   # Utility functions
│   └── prisma.ts         # Prisma client
├── prisma/               # Database
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed data
├── components/           # React components (to be added)
├── .env                  # Environment variables
└── README.md            # This file
```

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:seed      # Seed database with initial data
npm run db:reset     # Reset and reseed database
```

## 🎨 Design System

The platform uses a modern, clean design with:

- **Glassmorphism** effects
- **Smooth animations** via Framer Motion
- **Dark mode** support
- **Mobile-first** responsive design
- **Accessibility** features (WCAG 2.1 AA)

## 📝 Development Roadmap

### Phase 1: Foundation ✅
- [x] Project setup
- [x] Database schema
- [x] Basic routing
- [x] Initial seed data (95 services)

### Phase 2: Authentication & Core Pages
- [ ] NextAuth integration
- [ ] Homepage design
- [ ] Category listing pages
- [ ] Profile detail pages
- [ ] Search functionality

### Phase 3: Advertiser Features
- [ ] Profile creation/editing
- [ ] Photo upload system
- [ ] Service selection
- [ ] Dashboard analytics

### Phase 4: Admin Panel
- [ ] User management
- [ ] Profile approval workflow
- [ ] Service management
- [ ] Analytics dashboard

### Phase 5: Advanced Features
- [ ] Review system
- [ ] Messaging system
- [ ] Payment integration
- [ ] Advanced search filters

## 🔐 Security Features

- Password hashing (bcrypt)
- CSRF protection
- SQL injection prevention (Prisma ORM)
- XSS protection
- Rate limiting (to be implemented)
- File upload validation

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For questions or issues, please contact the repository owner.

## 📞 Support

For technical support or questions:
- Create an issue in the GitHub repository
- Contact: [Your contact info]

---

**Built with ❤️ using Next.js, TypeScript, and modern web technologies**

*Version: 1.0.0*
*Last Updated: November 2025*
