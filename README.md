# USIU Off-Campus Guide

This is the first guided development milestone: the original single-file HTML prototype has been moved into a Next.js application foundation.

## What is included now
- Responsive public-facing homepage based on the uploaded prototype.
- Search and category filters.
- Saved-place interaction (currently in React state only; persistent accounts are a later step).
- First-week checklist and Google Maps link.
- Supabase client dependencies and environment-variable template.
- Initial Supabase database schema for profiles, categories, businesses, reviews, saved places and submissions.

## Important status
The cards on the homepage are category placeholders, not verified business listings. The site does not yet have connected login, live database reads/writes, email notifications, payments or an admin dashboard. Do not publish unverified listings or collect real student data until the backend and security policies are configured and tested.

## Requirements
- Node.js 20.9 or newer
- npm
- A code editor (Visual Studio Code recommended)

## Run locally
1. Install Node.js LTS from https://nodejs.org/
2. Extract this ZIP.
3. Open the extracted `usiu-off-campus-guide` folder in VS Code.
4. Open VS Code Terminal and run:

   ```bash
   npm install
   npm run dev
   ```

5. Open http://localhost:3000 in your browser.

## Next milestone
Create a Supabase project, add its URL and public anon/publishable key to `.env.local`, run `supabase/schema.sql` in the Supabase SQL Editor, then connect authentication and database queries. Never put a Supabase service-role key in browser code or commit secrets to Git.
