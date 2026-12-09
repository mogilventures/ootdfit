# OOTD Collage

OOTD Collage turns an outfit photo into a labeled fashion-collage mood board. You upload a photo, optionally list the pieces (name, brand, link, product photo) and pick a style; Google's Gemini image model (`gemini-3-pro-image-preview`) draws the collage.

**The hosted app at [ootdfit.com](https://www.ootdfit.com/) is no longer running.** The site now shows a placeholder that points here. Everything you need to run your own copy is in this repository.

## Run it yourself

You need:

- Node.js and npm
- A [Convex](https://www.convex.dev/) account (the free plan is enough to start). Convex hosts the database, file storage, auth and the server functions in `convex/`.
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey). Image generation is billed by Google, so the key's project needs billing or credits.

Then:

```sh
git clone https://github.com/mogilventures/ootdfit.git
cd ootdfit
npm install

# 1. Create your own Convex deployment and push the functions.
#    Log in when prompted, create a new project and pick a cloud
#    deployment (a local one stops when this command exits). This
#    writes CONVEX_DEPLOYMENT and VITE_CONVEX_URL to .env.local.
npx convex dev --once

# 2. Set up Convex Auth. This sets SITE_URL, JWT_PRIVATE_KEY and JWKS
#    on your deployment. Accept http://localhost:5173 as the site URL
#    for local development.
npx @convex-dev/auth

# 3. Give the backend your Gemini key (replace the placeholder).
npx convex env set GOOGLE_AI_API_KEY YOUR_GEMINI_API_KEY

# 4. Start the frontend (Vite) and backend (convex dev) together.
npm run dev
```

The app opens at http://localhost:5173. Create an account (email and password), upload an outfit photo and the collage appears on your dashboard when Gemini finishes.

### Gemini model

`convex/googleAI.ts` asks for `gemini-3-pro-image-preview`, the model the hosted app used. Google has deprecated that preview model and lists `gemini-3-pro-image` as its replacement (see the [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)). If generation fails with a model-not-found error, change the `model` in `convex/googleAI.ts` to `gemini-3-pro-image` and run `npx convex dev --once` again.

### Environment variables

| Name | Where it lives | Set by |
| --- | --- | --- |
| `CONVEX_DEPLOYMENT` | `.env.local` | `npx convex dev` |
| `VITE_CONVEX_URL` | `.env.local` (read by the Vite frontend) | `npx convex dev` |
| `SITE_URL` | Convex deployment env | `npx @convex-dev/auth` |
| `JWT_PRIVATE_KEY`, `JWKS` | Convex deployment env | `npx @convex-dev/auth` |
| `GOOGLE_AI_API_KEY` | Convex deployment env | you, with `npx convex env set` |

Without `GOOGLE_AI_API_KEY`, or if the key's project has run out of credit, collages are marked as failed and the Convex logs show the error from `googleAI:generateCollageWithGoogle`.

### Deploying your copy

Deploy the functions to your production Convex deployment and build the frontend against it in one step:

```sh
npx convex deploy --cmd 'npm run build'
```

`convex deploy` sets `VITE_CONVEX_URL` to the production deployment for the build, so the site in `dist/` talks to production rather than the dev deployment in `.env.local`. It needs a production deploy key in `CONVEX_DEPLOY_KEY` when it runs in CI. Run `npx @convex-dev/auth --prod` and `npx convex env set --prod GOOGLE_AI_API_KEY YOUR_GEMINI_API_KEY` once to configure the production deployment. See the Convex [hosting docs](https://docs.convex.dev/production/hosting/) for Vercel and Netlify setups.

`scripts/vercel-build.sh` is the build command for ootdfit.com. It sets `VITE_SUNSET_PLACEHOLDER=1`, which makes the frontend render only the "no longer hosted" page (`src/SunsetPage.tsx`). Delete that line if you deploy your own copy with this script.

## Project structure

- `src/`: React frontend, built with [Vite](https://vitejs.dev/) and Tailwind CSS. `src/main.tsx` picks the full app (`src/ConvexAppRoot.tsx`) or the sunset page.
- `convex/`: Convex backend. `collages.ts` stores collages and schedules generation, `googleAI.ts` calls Gemini, `auth.ts` configures [Convex Auth](https://labs.convex.dev/auth) with the Password and Anonymous providers, and `router.ts` holds user-defined HTTP routes (kept separate from the auth routes in `http.ts`).

## License

MIT. See [LICENSE](LICENSE). Created by [Mogil Ventures, LLC](https://www.mogilventures.com/).
