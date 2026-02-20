# Personal Portfolio Website

A modern, responsive portfolio website built with Next.js, Tailwind CSS, Framer Motion, and Firebase.

## Features

- 🎨 Modern, responsive design with dark/light mode
- ⚡ Next.js 15 with App Router for optimal performance
- 🎭 Smooth animations with Framer Motion
- 🔥 Firebase integration for dynamic content
- 📱 Fully responsive across all devices
- 🎯 SEO optimized
- 🚀 Ready for deployment on Vercel

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Backend**: Firebase (Firestore, Storage, Authentication)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase account and project

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd My_Portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.local.example` to `.env.local`
   - Add your Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Firestore Database
4. Enable Firebase Storage
5. Enable Firebase Authentication (Email/Password)

### 2. Firestore Collections

Create the following collections:

#### `projects`
```javascript
{
  title: string,
  description: string,
  longDescription: string,
  technologies: string[],
  role: string,
  githubUrl: string (optional),
  liveUrl: string (optional),
  imageUrl: string,
  screenshots: string[],
  category: string,
  learnings: string[],
  featured: boolean,
  createdAt: timestamp
}
```

#### `experiences`
```javascript
{
  type: 'internship' | 'school' | 'workshop' | 'lecture',
  title: string,
  organization: string,
  mentor: string (optional),
  speaker: string (optional),
  duration: {
    start: timestamp,
    end: timestamp (optional)
  },
  description: string,
  topics: string[],
  tools: string[] (optional),
  achievements: string[] (optional),
  skills: string[] (optional),
  certificateUrl: string (optional),
  location: string (optional)
}
```

#### `blogs`
```javascript
{
  slug: string,
  title: string,
  excerpt: string,
  content: string (markdown),
  author: string,
  publishDate: timestamp,
  tags: string[],
  category: string,
  featuredImage: string,
  readingTime: number
}
```

#### `contacts`
```javascript
{
  name: string,
  email: string,
  subject: string,
  message: string,
  timestamp: timestamp
}
```

### 3. Storage Structure

```
/resume/
  - resume.pdf
/certificates/
  - certificate1.pdf
  - certificate2.pdf
/projects/
  - project1-image.jpg
  - project2-screenshot.png
/blog/
  - featured-image1.jpg
```

## Customization

### Personal Information

Update the following files with your information:

- `components/sections/HeroSection.tsx` - Name, title, bio
- `components/sections/AboutSection.tsx` - Education, interests, goals
- `components/sections/ContactSection.tsx` - Contact details
- `components/layout/Footer.tsx` - Social links
- `data/index.ts` - Skills and social links

### Images

Replace placeholder images:
- Add your profile image to `public/images/profile.jpg`
- Add resume to `public/resume.pdf` (or use Firebase Storage)

### Colors

Customize the color scheme in `tailwind.config.ts`:
- Update the `quantum` color palette
- Adjust dark mode colors

## Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Go to [Vercel](https://vercel.com)

3. Import your repository

4. Add environment variables in Vercel dashboard

5. Deploy!

The site will be automatically deployed on every push to the main branch.

## Project Structure

```
My_Portfolio/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/
│   ├── layout/              # Layout components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/            # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ResumeSection.tsx
│   │   ├── BlogSection.tsx
│   │   └── ContactSection.tsx
│   ├── ui/                  # Reusable UI components
│   │   ├── ProjectCard.tsx
│   │   ├── Timeline.tsx
│   │   ├── SkillBadge.tsx
│   │   ├── BlogCard.tsx
│   │   └── ContactForm.tsx
│   └── providers/           # Context providers
│       └── ThemeProvider.tsx
├── lib/
│   └── firebase/            # Firebase utilities
│       ├── config.ts
│       ├── firestore.ts
│       ├── storage.ts
│       └── auth.ts
├── data/                    # Static data
│   └── index.ts
├── types/                   # TypeScript types
│   └── index.ts
└── public/                  # Static assets
    ├── images/
    └── resume.pdf
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Performance

This portfolio is optimized for performance:
- ✅ Server-side rendering with Next.js
-✅ Image optimization with Next.js Image component
- ✅ Code splitting and lazy loading
- ✅ Lighthouse score > 90

## License

MIT License - feel free to use this template for your own portfolio!

## Support

For issues or questions, please create an issue in the repository.

---

Built with ❤️ using Next.js and Firebase
