# ReadMap – Official Project Brief

**Version:** 1.0  
**Date:** December 2, 2026  
**Status:** Active Development

---

## Product Overview

**ReadMap** is a smart reading-path application focused on **interconnected Romance and Fantasy Romance** book universes.

**Tagline:** *Never get lost in a book universe.*

### Core Problem
Many romance and fantasy romance authors write complex, interconnected universes with spin-offs, shared characters, and overlapping storylines. Traditional platforms only show series order or publication order, leaving readers confused about what they actually need to read before a specific book.

### Core Solution
When a user selects a target book, ReadMap generates a **personalized reading path** with three modes:

- **Quick Path** → Only essential books required to understand the target
- **Recommended Path** → Essential books + meaningful character/relationship context
- **Complete Path** → The fullest interconnected reading experience

Paths automatically adjust based on the user’s personal reading history and respect their chosen spoiler preference level.

---

## Target Audience (Initial Focus)

- Readers of interconnected Romance and Fantasy Romance
- Fans of complex author universes (Kristen Ashley style, Sarah J. Maas style, etc.)

---

## Technology Stack

| Layer              | Technology                  |
|--------------------|-----------------------------|
| Frontend           | Next.js (App Router) + TypeScript |
| Styling            | Tailwind CSS + shadcn/ui    |
| Database & Auth    | Supabase (PostgreSQL)       |
| Hosting            | Vercel                      |

---

## Milestone 1 Goals

- Solid database schema and migrations
- High-quality seed data (Sarah J. Maas + Kristen Ashley)
- Deterministic Reading Path Engine (Quick / Recommended / Complete)
- Basic user reading history
- Spoiler-aware explanations
- Simple but clean responsive web interface
- Admin capability to manage books and connections
- Documented API endpoints
- Automated acceptance tests for the path engine

---

## Out of Scope for Milestone 1

- Native iOS / Android apps
- Full visual universe map
- Social features, reviews, forums
- Payment / subscription system
- Covering all books ever published
- Advanced enterprise API features

---

## Long-Term Options

1. **Consumer App** – Standalone subscription product
2. **Technology Licensing** – License the engine + data to existing platforms
3. **Acquisition** – Build enough value to attract a buyer

---

## Current Decisions Locked

- Focus first on **Romance + Fantasy Romance**
- Use **Supabase**
- Build the **web app first**
- Keep the reading-path engine clean and reusable
