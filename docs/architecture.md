# Architecture Overview

## High-Level Design
The application is a monolithic Next.js application hosted on Vercel (or similar). It uses a PostgreSQL database for data persistence.

## Directory Structure
- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable UI components.
- `components/ui/`: shadcn/ui primitive components.
- `lib/`: Utility functions and shared logic.
- `docs/`: Project documentation.

## Authentication
- Custom email/password authentication.
- No social logins (Google, etc.) as per requirements.
