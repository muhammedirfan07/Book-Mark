# Smart Bookmark App

A simple real-time bookmark manager built with Next.js (App Router), Supabase, and Tailwind CSS.

## 🚀 Live Demo

🔗 Live URL: https://your-vercel-url.vercel.app  
🔗 GitHub Repository: https://github.com/your-username/your-repo

---

## 🛠 Tech Stack

- Next.js 14 (App Router)
- Supabase (Auth, Database, Realtime)
- Google OAuth (Supabase Auth)
- Tailwind CSS
- Vercel (Deployment)

---

## ✨ Features

- ✅ Google Login (OAuth only, no email/password)
- ✅ Add bookmarks (URL + title)
- ✅ Bookmarks are private per user
- ✅ Real-time updates (syncs across multiple tabs instantly)
- ✅ Delete your own bookmarks
- ✅ Fully deployed on Vercel

---

## 🏗 Architecture Overview

### Frontend
- Built using Next.js App Router
- Client components for real-time updates
- Supabase client for authentication and database access
- Tailwind CSS for styling

### Backend
- Supabase PostgreSQL database
- Row Level Security (RLS) for user-specific data protection
- Supabase Realtime for live updates

---

## 🔐 Authentication

Authentication is handled using Supabase Google OAuth provider.

Flow:
1. User clicks "Sign in with Google"
2. Supabase handles OAuth redirect
3. User session is stored securely
4. Session is checked on each page load

---

## 🗄 Database Structure

Table: `bookmarks`

| Column     | Type        |
|------------|------------|
| id         | uuid (PK)  |
| title      | text       |
| url        | text       |
| user_id    | uuid       |
| created_at | timestamp  |

### Row Level Security (RLS)

Policies ensure:
- Users can only SELECT their own bookmarks
- Users can only INSERT their own bookmarks
- Users can only DELETE their own bookmarks

Example policy logic:

```sql
auth.uid() = user_id


This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
