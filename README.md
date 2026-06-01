# EstateTrack

A full-stack real estate affiliate tracking platform built with Next.js 14, Tailwind CSS, and Supabase.

## Tech Stack

- **Frontend & Backend:** Next.js 14 App Router
- **Styling:** Tailwind CSS + Inter font
- **Database:** Supabase (PostgreSQL via `@supabase/supabase-js`)
- **Deployment:** Vercel

---

## Local Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Once the project is ready, open the **SQL Editor** (left sidebar)
3. Paste the contents of `supabase/schema.sql` and click **Run**
   - This creates the `properties`, `affiliates`, and `referrals` tables
   - It also seeds 6 Nigerian property listings

> **Important:** Disable Row Level Security (RLS) on all three tables. This prototype uses its own session logic — not Supabase Auth. You can disable RLS in the SQL editor by running:
> ```sql
> alter table properties disable row level security;
> alter table affiliates disable row level security;
> alter table referrals disable row level security;
> ```
> (This is already included in `schema.sql`.)

### 2. Configure Environment Variables

Copy your Supabase credentials from **Project Settings → API**:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 3. Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Public homepage with property listings |
| `/properties/[id]` | Property detail page with referral tracking |
| `/become-affiliate` | Affiliate registration form |
| `/affiliate/login` | Affiliate login |
| `/affiliate/dashboard` | Affiliate dashboard with stats and referral table |
| `/admin` | Admin panel (password: `admin1234`) |

---

## How the Referral System Works

1. An affiliate registers and gets a unique referral code (e.g., `ADA4821`)
2. Their referral link looks like: `https://yourdomain.com/?ref=ADA4821`
3. When a visitor clicks the link, the `ref` code is saved to `sessionStorage`
4. If the visitor clicks "Contact Us About This Property" on any listing, a referral is recorded

---

## Deploying to Vercel

1. Push this repository to GitHub
2. Import the project in the [Vercel dashboard](https://vercel.com/new)
3. In **Project Settings → Environment Variables**, add all three:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_BASE_URL` — set this to your actual Vercel deployment URL (e.g. `https://estatetrack.vercel.app`)
4. Deploy

---

## Admin Credentials

The admin panel at `/admin` uses a hardcoded password for this prototype:

```
Password: admin1234
```
