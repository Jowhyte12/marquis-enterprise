# Marquis Enterprise

Marquis Enterprise is a developer and AI automation studio website built with Next.js. It introduces web development, business automation, and AI customer support services, including Maira, the AI concierge.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## AI concierge setup

Maira uses the OpenAI API through the server-side route at `app/api/chat/route.ts`. Configure `OPENAI_API_KEY` as a production environment variable in Vercel. Do not commit the key to the repository.

## Deploy

The project is deployed on Vercel and connected to its GitHub repository. Push changes to the production branch to deploy updates.
