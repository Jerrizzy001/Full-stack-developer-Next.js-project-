# Met Art Explorer

Search The Met's collection, save favourites and keep a search history. Sign-in and saved data use **Firebase** (Authentication with email and password, plus Cloud Firestore).

## Firebase setup

1. In the [Firebase console](https://console.firebase.google.com/), create a project.
2. **Authentication** > Get started > Sign-in method > enable **Email/Password**.
3. **Firestore Database** > Create database (production mode), then open the **Rules** tab, paste the contents of `firestore.rules` and click **Publish**.
4. **Project settings** > General > Your apps > add a **Web** app. Copy `apiKey`, `authDomain`, `projectId` and `appId` from its config.
5. **Authentication** > Settings > Authorized domains: add your Vercel domain (for example `assignment6-bti.vercel.app`).
6. Put the four values in `.env.local` (see `.env.example`) and in Vercel > Settings > Environment Variables, then redeploy.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev
```

To test without a real project, start the emulators with `npx firebase-tools emulators:start --project demo-metart` and set `NEXT_PUBLIC_FIREBASE_USE_EMULATORS=true`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID=demo-metart` and any non-empty `NEXT_PUBLIC_FIREBASE_API_KEY`.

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
