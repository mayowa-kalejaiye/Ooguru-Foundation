# Quick Setup Guide

## Install Dependencies

```bash
npm install
```

This will install all required packages including Next.js, React, TypeScript, and Tailwind CSS.

## Run Development Server

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

## Note on Lint Errors

The TypeScript lint errors you see are **normal** and will disappear after running `npm install`. They occur because:
- TypeScript can't find Next.js type definitions until dependencies are installed
- The IDE needs the installed packages to resolve imports

After installation, all lint errors should resolve automatically.

