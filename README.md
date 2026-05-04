# Bee Swarming and Abscondment Detection System (BSADS)

A modern, responsive blog-style website for a university final-year project. Built with React (Vite), Tailwind CSS, and React Router.

## Features
- Nature-inspired, academic design (honey gold, amber, greens, browns)
- Responsive layout for desktop and mobile
- **Supabase integration** — PostgreSQL database, storage, and API (free tier)
- Falls back to local data files when Supabase is not configured
- Local image assets
- Honeycomb pattern accents
- Clean, minimal UI
- Ready for Netlify/Vercel deployment

## Setup & Development

### 1. Install dependencies
```
npm install
```

### 2. Run locally
```
npm run dev
```

### 3. Build for production
```
npm run build
```

### 4. Deploy
- Deploy the `dist` folder to Netlify, Vercel, or any static host.

## Project Structure
- `src/components/` — Reusable UI components
- `src/pages/` — Page components for routing
- `src/data/` — Blog posts, team, and gallery data
- `src/assets/images/` — Local images (add your own)

## Customization
- Replace placeholder images in `src/assets/images/`
- Update team, blog, and gallery data in `src/data/`
- Edit university/supervisor/contact info in `Footer.jsx`

## Supabase Setup (Optional)

The site works fully with local data files. To use Supabase for dynamic content:

1. Create a free project at [supabase.com](https://supabase.com)
2. Copy `.env.example` to `.env` and fill in your credentials:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
3. Run the SQL in `supabase-schema.sql` in the Supabase SQL Editor to create tables and seed data
4. Create a public **images** bucket in Supabase Storage and upload your images
5. Update the `featured_image`, `image`, and `src` columns with the public URLs from Storage

The app automatically detects Supabase credentials and fetches from the database. Without them, it uses local data files as a fallback.

## Credits
- Project by [Your Team]
- Supervisor: [Supervisor Name]
- University: [Your University]

---

**BSADS: Research-driven beekeeping for a sustainable future.**
