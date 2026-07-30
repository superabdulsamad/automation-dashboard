# AI Command Center

Modern AI-powered business automation dashboard for managing CRM, tasks, analytics, attendance, workflows, and AI assistants.

## Features

- Firebase-ready authentication with email/password and Google sign-in, plus protected routes and demo fallback when environment variables are absent.
- CRM pipeline with search, filters, add lead modal, status updates, delete actions, notes, and timeline data.
- Kanban task manager with priorities, owners, due dates, comments, attachments-ready data, and status changes.
- AI Assistant with conversation history, prompt suggestions, markdown rendering, code blocks, copy response, typing animation, and provider abstraction.
- Attendance clock in/out, monthly summary, working hours, and calendar-ready records.
- Analytics dashboards using Recharts for productivity, AI usage, task completion, and lead conversion.
- Profile and settings screens for avatar upload, theme persistence, notifications, language, security, and API-key placeholders.
- Responsive dark/light UI inspired by Linear, Notion, Vercel, OpenAI Dashboard, and Stripe Dashboard.

## Screenshots

> Add screenshots after running locally: Login, Dashboard, CRM, Tasks, AI Assistant, Analytics.

## Tech Stack

React 19, Vite, TypeScript strict mode, TailwindCSS, React Router, React Hook Form, React Icons, Framer Motion-ready patterns, Recharts, Axios-ready services, Firebase SDK, Context API, and React Hot Toast.

## Architecture

```text
src/
  components/      Reusable layout, charts, modal, confirmation dialog
  contexts/        Authentication and theme state
  firebase/        Firebase app/auth/firestore/storage setup
  hooks/           Firestore realtime collection hook with demo fallback
  pages/           Route-level product screens
  services/        AI provider abstraction and Firestore wrappers
  styles/          Tailwind base styles and design tokens
  types/           Shared TypeScript domain models
  utils/           Demo seed data
```

## Installation

```bash
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in Firebase and AI provider values. API keys are never hardcoded.

## Deployment

- **Vercel:** import the repository, set environment variables, and use the Vite defaults.
- **Netlify:** build command `npm run build`, publish directory `dist`.
- **Firebase Hosting:** run `npm run build`, then deploy `dist` with Firebase Hosting.

## Future Improvements

- Add drag-and-drop task movement.
- Add Firestore security rules and indexes.
- Connect a production LLM provider implementation.
- Add Vitest and Playwright coverage.

## License

MIT
