# Goyoudam’s playground

고등학생들이 종이책을 읽고, 질문하고, 대화하고, 토론하며 언어적·인문학적 사고를 키우는 책 놀이터.

## Tech stack

- Next.js App Router + React + TypeScript
- Tailwind CSS v4
- Supabase (PostgreSQL, Auth) — backend integration planned
- Vercel — deployment target

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Project structure

```text
src/
  app/                 # App Router pages, layout, global styles
  components/          # Reusable UI components
  lib/                 # Shared utilities and Supabase clients (to be added)
supabase/
  migrations/          # Database migrations
public/                # Static assets
```

## Product principles

1. Encourage real paper-book reading; do not replace reading with screen-only summaries.
2. Make curiosity and questions more important than completion metrics.
3. Support evidence-based disagreement and respectful discussion.
4. Design for high-school students: privacy, moderation, and safe participation are first-class requirements.

## Planned milestones

- [x] Brand landing page and responsive foundation
- [ ] Supabase project and schema
- [ ] Book discovery and personal reading shelf
- [ ] Reading notes, questions, and discussion rooms
- [ ] Moderation/reporting and age-appropriate community safeguards
- [ ] Authentication and deployment

## Environment variables

See `.env.example`. Never commit `.env.local` or service-role keys.
