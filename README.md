# Time Tracker

A Next.js application for tracking time activities. Users can start, finish, and manage time-tracked activities with a clean, component-based interface.

## Features

- Start and finish time activities
- Edit activity names
- Delete activities
- Group activities by day
- Settings page for configuration
- Component-based architecture with Storybook
- Testing with Jest and React Testing Library

## Project Structure

```
src/
├── app/
│   ├── layout.js          # Root layout with header
│   ├── page.js            # Home page with activity tracking
│   └── settings/
│       └── page.js        # Settings page
├── components/
│   ├── Header.js          # Navigation header
│   ├── StartButton.js     # Button to start new activity
│   ├── ActivityList.js    # List of activities grouped by day
│   └── ActivityItem.js    # Individual activity item
├── lib/
│   └── utils.js           # Utility functions for time formatting
├── styles/
├── __tests__/             # Unit tests
├── stories/               # Storybook stories
└── ...
```

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run Jest tests
- `npm run test:watch` - Run tests in watch mode
- `npm run storybook` - Start Storybook development server
- `npm run build-storybook` - Build Storybook for production

## Testing

Run tests with:

```bash
npm test
```

## Storybook

View components in isolation with Storybook:

```bash
npm run storybook
```

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
