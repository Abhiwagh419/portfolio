# Abhishek Wagh, portfolio

Personal portfolio site: a home page, one page per project, and a contact form that opens the visitor's email app.

Built with TanStack Start, React, TypeScript and Tailwind CSS. Deploys to Cloudflare Workers.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit tests
npm run build    # production build
```

## Change the content

- Profile, email, phone and social links: `src/data/site.ts`
- Projects (text, stack, links, screenshots): `src/data/projects.ts`
- Resume: replace `public/resume.pdf`
- Portrait: replace `public/portrait.jpg`

### Add real screenshots

1. Put the images in `public/shots/`, for example `public/shots/orbit-1.png`.
2. In `src/data/projects.ts`, set `imageUrl: "/shots/orbit-1.png"` on the matching screenshot.

Until an image is set, a coloured placeholder frame is shown.

## Deploy

The build target is picked automatically: on Vercel it produces a Vercel build, anywhere else it produces a Cloudflare Workers build.

### Vercel (GitHub import)

1. Push this project to a GitHub repository.
2. On vercel.com choose Add New, then Project, and import the repository.
3. Set Framework Preset to **Other**. Keep the default build command (`npm run build`) and leave Output Directory empty.
4. Deploy.

### Cloudflare Workers

```bash
npm run build
npx wrangler login
npx wrangler deploy
```
