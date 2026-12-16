This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Ordering and contact

The studio's Instagram account and email don't exist yet, so the site doesn't
link to them. Everything about ordering and contact lives in one file:
[`src/config/contact.ts`](src/config/contact.ts).

```ts
const ordersOpen = false as boolean;

const instagramHandle = "xibelani.traditional";
const email = "studio@xibelani.co.za";
```

**While `ordersOpen` is `false`** (now):

- Every order control opens a small "Ordering opens soon on Instagram." note
  instead of a link: the bag icon and "Order on Instagram" on product pages
  (the note names the piece, e.g. "This piece is XB-08 (Harvest Yellow Set)."),
  the bag icon and "Open Instagram" on the shop page, and the Instagram link
  and six enquiry types on the contact page.
- The email address isn't shown anywhere, and neither the handle nor the email
  is linked or included in the site's JavaScript.

**When the account and email are live:**

1. Check `instagramHandle` and `email` in `src/config/contact.ts`.
2. Set `ordersOpen` to `true`.
3. Deploy.

The order buttons then open Instagram with a prepared message ("Hi Xibelani,
I want to order XB-08 (Harvest Yellow Set). My size is:"). The contact
enquiries open an email with the enquiry as the subject, the email address
reappears on the contact page, and the shop footer says "DM @handle with item
code + size." No other file needs to change.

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
