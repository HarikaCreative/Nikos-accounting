# Nikos & Co Accounting Website

## Overview
A simple, professional website for an accounting company in Souda, Crete with three languages (English, Greek, Norwegian).

## Features
- **Three pages:**
  - Landing page with Souda harbor image and welcome text
  - Services page with pricing (ex. VAT)
  - Contact page with team and contact form
- **Three languages:** English (default), Greek, Norwegian
- **Flag-based language toggle:** 🇬🇧 🇬🇷 🇳🇴
- **Responsive design:** Works on mobile, tablet, and desktop

## Quick Start

### Installation
```bash
# Extract the project
tar -xzf nikos-accounting.tar.gz
cd nikos-accounting

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000` to see the site.

### Building for Production
```bash
npm run build
```

## Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Upload the project folder
4. Vercel will automatically detect Next.js and deploy

Your site will be live at a `.vercel.app` URL.

## Customization

### Change Content
Edit `lib/translations.ts` to modify all text content in all three languages.

### Change Team Members
Edit the `team` array in `app/contact/page.tsx`

### Change Services & Prices
Edit the `services` array in `app/services/page.tsx`

### Change Hero Image
Edit the `backgroundImage` URL in `app/page.tsx`

## Tech Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- React 19

## Project Structure
```
nikos-accounting/
├── app/              # Pages (home, services, contact)
├── components/       # Navigation & LanguageToggle
├── lib/              # Language context & translations
└── public/           # Static files
```

## Contact Form
The contact form has basic validation. To make it functional:
- Connect to an email service (SendGrid, Mailgun, Resend)
- Or implement a Next.js API route to handle submissions

## License
Delivered as part of Hárika Creative services.
