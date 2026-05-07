# LeadAgent

Premium SaaS landing page for LeadAgent, an AI lead follow-up agent for dental clinics. Built with Next.js App Router, TypeScript, and Tailwind CSS for deployment on Vercel.

## Install

```bash
npm install
```

## Configure Environment

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

Required variables:

```bash
N8N_DENTIST_DEMO_WEBHOOK_URL=https://benaboud-mohamed.app.n8n.cloud/webhook/leadagent/dentist-demo
N8N_WEBHOOK_URL_TEST=https://benaboud-mohamed.app.n8n.cloud/webhook-test/leadagent/dentist-demo
N8N_WEBHOOK_URL_PRODUCTION=https://benaboud-mohamed.app.n8n.cloud/webhook/leadagent/dentist-demo
N8N_AI_DEMO_WEBHOOK_URL_TEST=https://benaboud-mohamed.app.n8n.cloud/webhook-test/leadagent/new-lead
N8N_AI_DEMO_WEBHOOK_URL_PRODUCTION=https://benaboud-mohamed.app.n8n.cloud/webhook/leadagent/new-lead
N8N_WEBHOOK_MODE=test
LEADAGENT_OWNER_EMAIL=your-email@example.com
```

`N8N_DENTIST_DEMO_WEBHOOK_URL` takes priority for the contact / book demo form when set. `N8N_AI_DEMO_WEBHOOK_URL_TEST` and `N8N_AI_DEMO_WEBHOOK_URL_PRODUCTION` are used by the live AI demo form. Use `/webhook/` production URLs for the live landing page. Use `/webhook-test/` URLs only while the n8n editor is listening for a test event.

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Forms and API Route

Both forms submit only to the server route:

```text
POST /api/leadagent
```

The frontend does not call n8n directly.

### Live AI Demo Form

The demo form sends a sample dental lead to `/api/leadagent`. The API route validates the fields and forwards this payload to the AI demo workflow at `leadagent/new-lead`:

```json
{
  "demo_mode": true,
  "owner_email": "owner@example.com",
  "business_name": "Bright Smile Dental Clinic",
  "business_niche": "Dental clinic",
  "services": "Teeth whitening, dental implants, braces, dental cleaning",
  "location": "Algiers",
  "opening_hours": "Not provided",
  "booking_link": "https://calendly.com/example",
  "lead_name": "Sarah",
  "lead_email": "sarah@example.com",
  "lead_phone": "+213000000000",
  "lead_message": "Hi, I want to know the price for teeth whitening. Do you have availability this week?",
  "lead_source": "Landing page AI demo"
}
```

The UI displays returned values such as `lead_id`, `lead_score`, `suggested_reply`, `next_action`, `status`, and `demo_mode`.

### Contact / Book Demo Form

The contact form sends visitor input to `/api/leadagent`. The API route validates the contact fields, transforms them into the dentist booking workflow payload shape, and forwards it to `leadagent/dentist-demo`.

The transformed payload includes:

```json
{
  "demo_mode": false,
  "owner_email": "your-email@example.com",
  "business_name": "LeadAgent",
  "business_niche": "AI lead follow-up service for dental clinics",
  "services": "Free demo, AI lead follow-up setup, missed lead recovery, appointment booking automation",
  "location": "Online",
  "opening_hours": "Not provided",
  "booking_link": "",
  "lead_name": "Contact name",
  "lead_email": "contact@example.com",
  "lead_phone": "+213000000000",
  "lead_message": "Clinic name: Clinic. Location: City. Current lead source: Website. Message: Message",
  "lead_source": "Landing page contact form"
}
```

## Deploy to Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add the environment variables from `.env.example` in Vercel Project Settings.
4. Deploy.

To switch from the test webhook to production, set:

```bash
N8N_WEBHOOK_MODE=production
```

Then redeploy or update the runtime environment according to your Vercel setup.
