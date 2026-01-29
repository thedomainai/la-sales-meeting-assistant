# LA Sales Meeting Assistant - Coding Agent Guide

## Product Context

### Vision

AI-powered sales meeting preparation assistant for local government hometown tax (ふるさと納税) consulting. Automates research and preparation for first-time sales meetings with municipalities.

### Current Phase

| Phase | Status | Priority |
|-------|--------|----------|
| MVP | In Progress | Core meeting preparation features |

---

## Project Overview

This application helps sales teams prepare for initial meetings with local governments by:
- Collecting municipality information automatically
- Analyzing hometown tax (ふるさと納税) data
- Generating meeting preparation materials with AI

---

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Run development server
npm run dev

# Run tests
npm run test
npm run test:e2e
```

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 15 (App Router) |
| Database | Supabase PostgreSQL |
| ORM | Drizzle |
| Auth | Supabase Auth |
| AI | Vercel AI SDK (@ai-sdk/anthropic) |
| Styling | Tailwind CSS + shadcn/ui |
| Testing | Vitest + Playwright |
| Linting | Biome |

---

## Directory Structure

```
la-sales-meeting-assistant/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth routes
│   ├── (main)/            # Main application routes
│   └── api/               # API routes
├── features/              # Feature modules
│   ├── meetings/          # Meeting preparation feature
│   └── municipalities/    # Municipality data feature
├── components/ui/         # shadcn/ui components
├── lib/                   # Utilities
│   ├── ai/               # AI SDK setup
│   ├── db/               # Drizzle schema
│   └── supabase/         # Supabase clients
├── schemas/               # Zod validation schemas
├── tests/                 # Test files
└── docs/                  # Documentation
```

---

## Feature: Municipality Data

Key data points to collect for meeting preparation:

### Basic Info
- 寄付額の推移 (Donation trends - 5 year history)
- ポータル数 (Number of portals)
- 返礼品数 (Number of return gifts)
- 主要返礼品 (Major return gifts)
- 掲載事業者様数 (Listed business count)
- 域内事業者様数 (Local business count)

### Strategy Analysis
- 座組 (Business structure)
- 返礼品比率 (Return gift ratio)
- 配送料 (Shipping costs)
- 5割経費の内訳 (50% expense breakdown)

### Return Gift Enhancement
- SKU設計 (SKU design)
- デザイン (Design - photos, creatives, descriptions)
- レビュー (Reviews - count, rating)
- 配送期間 (Delivery period)

---

## Coding Conventions

### File Naming
- **Components**: PascalCase (`MeetingForm.tsx`)
- **Hooks**: camelCase with `use` prefix (`useMunicipality.ts`)
- **Actions**: `actions.ts` in feature directories

### Import Order
```typescript
// 1. React/Next.js
import { useState } from "react";

// 2. External libraries
import { useChat } from "@ai-sdk/react";

// 3. UI components
import { Button } from "@/components/ui/button";

// 4. Features
import { MunicipalityCard } from "@/features/municipalities";

// 5. Lib
import { createClient } from "@/lib/supabase/server";

// 6. Types
import type { Municipality } from "@/lib/db/schema";
```

---

## Git Workflow

### Branch Naming
```
<type>/<issue-number>-<short-description>
```

### Commit Format
```
<type>(<scope>): <description> (#<issue>)

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>
```

Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`
