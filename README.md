# Login & Signup Form - Next.js

A beautiful animated login and signup form converted to Next.js.

## Getting Started

### Install Dependencies

If dependencies aren't installed yet, run:

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Features

- ✨ Beautiful animated transitions between login and signup forms
- 📱 Fully responsive design
- 🎨 Modern UI with gradient effects
- ⚡ Built with Next.js 14 and React 18

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main login/signup page component
│   └── globals.css     # Global styles
├── package.json        # Dependencies and scripts
├── next.config.js      # Next.js configuration
└── tsconfig.json       # TypeScript configuration
```

## How It Works

The form uses React state to toggle between login and signup views. Clicking "Sign Up" or "Sign In" triggers smooth CSS animations that slide the forms and background shapes.

