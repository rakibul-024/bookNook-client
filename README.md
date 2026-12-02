# BookNook

BookNook is a community-powered bookshelf for discovering, sharing, and borrowing books.

**Live website:** Not deployed yet. Add the frontend URL here after deploying the client.

**Backend API:** [https://book-nook-server-blue.vercel.app](https://book-nook-server-blue.vercel.app)

## Features

- Browse and search the community book collection, with category filters and responsive book cards.
- Discover the six newest arrivals from the home page and explore a Swiper-powered banner.
- Create an account with email and password or Google, with BetterAuth-backed sessions.
- Add and manage contributed books, including cover image uploads.
- Borrow available books, track return dates, and return books from a personal borrowing list.
- View private book details and profile pages with sign-in protection and return-to-page redirects.
- Relay authenticated API requests through the client origin, avoiding browser CORS failures.
- Get success and error feedback through toast notifications.

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm run build
npm run dev
```

Copy `.env.example` to `.env` and provide the real MongoDB, BetterAuth, OAuth, and ImgBB credentials.

## Deploy on Vercel

Set the variables from `.env.example` in the Vercel project settings:

- Set `NEXT_PUBLIC_API_URL` to the backend API URL above (or your replacement API URL).
- Set `BETTER_AUTH_URL` to the deployed frontend origin, and set the MongoDB and BetterAuth secret values.
- Add these Google and GitHub OAuth callback URLs: `https://<your-frontend-domain>/api/auth/callback/google` and `https://<your-frontend-domain>/api/auth/callback/github`.
- Set the ImgBB API key to enable direct cover uploads.

`NEXT_PUBLIC_API_URL` is included at build time, so redeploy after changing it. The browser sends private API requests to the same-origin `/api/backend` route, which relays the bearer token to the backend; the backend must still validate that JWT. The frontend itself has not been deployed yet, so its live URL remains to be added here.
