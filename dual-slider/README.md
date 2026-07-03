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













dual-motion-slider/
│
├── public/
│   ├── images/
│   │   ├── slide-1.webp
│   │   ├── slide-2.webp
│   │   ├── slide-3.webp
│   │   └── ...
│   └── icons/
│
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── favicon.ico
│   │
│   ├── components/
│   │   └── DualSlider/
│   │       ├── DualSlider.tsx          # Main component
│   │       ├── TextSlider.tsx          # Left text slider
│   │       ├── ImageSlider.tsx         # Right image slider
│   │       ├── Navigation.tsx          # Prev/Next buttons
│   │       ├── Counter.tsx             # 1 / 5
│   │       ├── ProgressBar.tsx         # Progress indicator
│   │       ├── SlideContent.tsx        # Title, description, CTA
│   │       ├── SlideImage.tsx          # Image component
│   │       ├── index.ts                # Barrel exports
│   │       │
│   │       ├── hooks/
│   │       │   ├── useDualSlider.ts
│   │       │   ├── useSwiperController.ts
│   │       │   ├── useProgress.ts
│   │       │   └── useKeyboardNavigation.ts
│   │       │
│   │       ├── animations/
│   │       │   ├── textAnimation.ts
│   │       │   ├── imageAnimation.ts
│   │       │   ├── progressAnimation.ts
│   │       │   └── index.ts
│   │       │
│   │       ├── styles/
│   │       │   ├── DualSlider.module.css
│   │       │   ├── TextSlider.module.css
│   │       │   ├── ImageSlider.module.css
│   │       │   ├── Navigation.module.css
│   │       │   ├── Counter.module.css
│   │       │   ├── ProgressBar.module.css
│   │       │   └── animations.module.css
│   │       │
│   │       └── types.ts
│   │
│   ├── data/
│   │   └── slides.ts
│   │
│   ├── lib/
│   │   ├── swiper.ts
│   │   ├── constants.ts
│   │   └── helpers.ts
│   │
│   ├── types/
│   │   └── slider.ts
│   │
│   └── styles/
│       ├── variables.css
│       ├── reset.css
│       └── utilities.css
│
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md