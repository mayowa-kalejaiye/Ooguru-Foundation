# Òogórùn - Next.js Website

A beautiful, modern, donation-focused website for Òogórùn, a student-led non-profit organization supporting non-teaching staff in university communities.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

## 📁 Project Structure

```
oogoru/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── donate/             # Donate page
│   ├── what-we-do/         # What We Do page
│   ├── impact/             # Impact page
│   ├── transparency/       # Transparency page
│   └── contact/            # Contact page
├── components/             # Reusable components
│   ├── Navbar.tsx         # Navigation component
│   └── Footer.tsx         # Footer component
├── styles/                # Global styles
│   └── globals.css        # Tailwind CSS imports
└── public/                # Static assets
```

## 🎨 Features

- **Next.js 14** with App Router
- **Tailwind CSS** for styling
- **TypeScript** for type safety
- **Responsive Design** - Mobile-first approach
- **Beautiful UI** - Modern, professional design with images
- **SEO Optimized** - Proper meta tags and semantic HTML
- **Fast Performance** - Optimized images and code splitting

## 📝 Customization

Before launching, update the following:

### Donate Page (`app/donate/page.tsx`)
- Replace `[Bank Name]` with your actual bank name
- Replace `[Account Name]` with your actual account name
- Replace `[Account Number]` with your actual account number

### Contact Page (`app/contact/page.tsx`)
- Replace `[email@example.com]` with your actual email address(es)
- Replace `[donations@example.com]` with your donations email (if different)
- Replace `[Phone Number]` with your actual phone number
- Replace `[Name/Role]` placeholders with actual organizing team member names and roles, or remove the section if preferred

## 🛠️ Build & Deploy

### Build for Production

```bash
npm run build
# or
yarn build
```

### Start Production Server

```bash
npm start
# or
yarn start
```

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Vercel will automatically detect Next.js and deploy

## 🎯 Pages

- **Home** (`/`) - Hero section, mission, who we help, and CTA
- **About** (`/about`) - Founding story, problem statement, values, and approach
- **What We Do** (`/what-we-do`) - Support mechanisms, process, current focus, and future plans
- **Impact** (`/impact`) - Completed activities, pilot programs, and impact metrics
- **Donate** (`/donate`) - Bank details and donation instructions
- **Transparency** (`/transparency`) - Fund handling, accountability, and ethical use
- **Contact** (`/contact`) - Contact information and organizing team details

## 🎨 Design

The website features:
- Clean, modern design with Tailwind CSS
- Beautiful gradient hero sections
- High-quality images from Unsplash
- Responsive cards and layouts
- Smooth hover effects and transitions
- Professional color scheme (blues and grays)
- Font Awesome icons for visual elements

## 📦 Dependencies

- **next** - React framework
- **react** - UI library
- **react-dom** - React DOM renderer
- **tailwindcss** - Utility-first CSS framework
- **typescript** - Type safety

## 🔧 Development

- Run `npm run dev` for development
- Run `npm run build` to build for production
- Run `npm run lint` to check for linting errors

## 📄 License

© 2024 Òogórùn. All rights reserved.
