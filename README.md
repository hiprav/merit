This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
![Uploading image.png…]()

## Enquiry form setup

1. Create a Neon PostgreSQL database and add its connection string to `.env.local`:

```bash
DATABASE_URL=your_neon_connection_string
```

2. Run `db/schema.sql` in the Neon SQL Editor.

3. Start the app with `npm run dev`. Form submissions are stored through `POST /api/enquiries`.

## Admin dashboard

The protected dashboard is available at `/admin`. Apply the Drizzle migration before first use:

```bash
npm run db:migrate
npm run admin:create
```

`admin:create` interactively creates a bcrypt-hashed admin account. There is no public admin registration route. The dashboard includes enquiry statistics, search, status filters, detail views, status updates, and internal notes.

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
