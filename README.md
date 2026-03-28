# اسلامی مسائل - Islamic Masail

Islamic Q&A web application built with Next.js 14, Supabase, Google Gemini AI, and Telegram Bot integration.

![Islamic Masail](https://img.shields.io/badge/Islamic-Masail-1B4332?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge)

## Features

- 🔍 **Search** — Search Islamic rulings in Urdu and Roman Urdu
- 🤖 **AI Fallback** — Gemini AI answers when no results found
- 📱 **Telegram Sync** — Auto-import questions from Telegram channel
- 📤 **Submit Questions** — Users can submit their own questions
- 🕌 **RTL Design** — Beautiful Islamic green & gold theme with Noto Nastaliq Urdu font
- 📲 **Mobile First** — Responsive design for all devices

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **AI**: Google Gemini API
- **Bot**: Telegram Bot API
- **Deploy**: Vercel

## Setup

### 1. Clone and Install

```bash
git clone <repo-url>
cd islamic-rulings
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_KEY` | Supabase service role key |
| `GEMINI_API_KEY` | Google Gemini API key |
| `TELEGRAM_BOT_TOKEN` | Telegram bot token |
| `TELEGRAM_CHANNEL_ID` | Telegram channel ID |
| `TELEGRAM_WEBHOOK_SECRET` | Secret for webhook verification |
| `ADMIN_SECRET_KEY` | Secret for admin API access |

### 3. Database Setup

Create the `pending_questions` table in Supabase SQL Editor:

```sql
CREATE TABLE IF NOT EXISTS pending_questions (
  id BIGSERIAL PRIMARY KEY,
  name TEXT,
  question TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 4. Seed Data

```bash
npm install dotenv
node scripts/seed.js
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Telegram Webhook Setup

After deploying to Vercel, register the webhook:

```
https://api.telegram.org/bot{YOUR_BOT_TOKEN}/setWebhook?url=https://your-app.vercel.app/api/webhook/telegram&secret_token=islamic_masail_secret_2024
```

## API Routes

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/search?q=query&category=cat` | Search masail |
| `POST` | `/api/submit` | Submit a question |
| `POST` | `/api/ai` | Get AI answer |
| `POST` | `/api/webhook/telegram` | Telegram webhook |
| `POST` | `/api/admin/add` | Add masail (admin) |

### Admin Add Example

```bash
curl -X POST https://your-app.vercel.app/api/admin/add \
  -H "Content-Type: application/json" \
  -H "x-admin-secret: admin_secret_2024" \
  -d '{
    "question_urdu": "سوال",
    "answer_urdu": "جواب",
    "category": "نماز",
    "source": "ماخذ"
  }'
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Set all environment variables in Vercel project settings.

## License

ISC
