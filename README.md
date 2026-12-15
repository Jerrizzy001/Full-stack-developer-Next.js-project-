# Met Art Explorer

Search The Met's collection, save favourites and keep a search history. Sign-in and saved data use **Supabase** (Auth with email and password, plus a Postgres table protected by row level security). There is no separate API server.

## Supabase setup

1. In the [Supabase dashboard](https://supabase.com/dashboard), create a project (or use the existing one).
2. **SQL Editor**: run `supabase/migrations/20261215000000_user_data.sql`. It creates `public.user_data` (one row per user with `favourites` and `history`) and the row level security policies so each user can only read and change their own row.
3. **Authentication > Sign In / Providers**: make sure **Email** is enabled. If **Confirm email** is on, new users get a confirmation link and must open it before logging in; the app tells them so.
4. **Authentication > URL Configuration**: set **Site URL** to your deployed URL (for example `https://assignment6-bti.vercel.app`) so confirmation links come back to the app.
5. **Project Settings > API**: copy the project URL and the **publishable** key (the legacy `anon` key also works). Never put the `service_role` or secret key in this app.
6. Put both values in `.env.local` (see `.env.example`) and in Vercel > Settings > Environment Variables, then redeploy.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev
```

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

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

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.
