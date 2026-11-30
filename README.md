# Nexora Systems

Nexora Systems is a developer and AI automation studio website built with Next.js. It introduces web development, business automation, and AI customer support services, including Maira, the AI concierge.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## AI concierge setup

Maira sends chat messages through the server-side route at `app/api/chat/route.ts`. To use the n8n Chat Trigger, configure `N8N_MAIRA_WEBHOOK_URL` with the active n8n Chat URL in Vercel and redeploy. Keep it server-side; do not use a `NEXT_PUBLIC_` prefix or commit the webhook URL. The workflow should be active, accept embedded chat, and return a text response (`output`, `text`, `reply`, or `response`). Each chat session reuses a session ID so an n8n memory node can maintain context.

If `N8N_MAIRA_WEBHOOK_URL` is unset, Maira falls back to OpenAI; configure `OPENAI_API_KEY` in Vercel for that option. Each message sent to n8n starts a workflow execution.

## Deploy

The project is deployed on Vercel and connected to its GitHub repository. Push changes to the production branch to deploy updates.
