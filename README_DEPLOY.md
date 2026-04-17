Deployment instructions

1) Backend — Render (recommended)

- Go to https://render.com and create a new "Web Service".
- Connect your GitHub repo: https://github.com/dhruvmeeena36/Flash-sale-backend.git
- Set the "Root Directory" to `server`.
- Runtime: `Node`
- Build Command: `npm install`
- Start Command: `node index.js`
- Add the following Environment Variables in Render (use values from your `.env.local`):
  - `REDIS_HOST` = redis-17348.c8.us-east-1-2.ec2.cloud.redislabs.com
  - `REDIS_PORT` = 17348
  - `REDIS_USERNAME` = default
  - `REDIS_PASSWORD` = <your-redis-password>
  - `MONGO_URI` = <your-mongo-uri>
  - `PUBLIC_URL` = https://flash-sale-backend-ke64.onrender.com    # set to your Render service URL
  - `TEST_SECRET` = <pick-a-strong-secret>                        # required to run server-side tests
  - `REDIS_HOST` = redis-17348.c8.us-east-1-2.ec2.cloud.redislabs.com
  - `REDIS_PORT` = 17348
  - `REDIS_USERNAME` = default
  - `REDIS_PASSWORD` = <your-redis-password>
  - `MONGO_URI` = <your-mongo-uri>

Notes:
- Use a cloud Redis provider (Upstash or Redis Cloud). Local Redis won't work.
- If you use Upstash, set `REDIS_URL` instead and the app will use it.

6) GitHub Actions (optional — automated deploy)

- This repo now contains a workflow at `.github/workflows/auto-deploy.yml` that will:
  - Trigger a Render deploy via the Render API
  - Wait for the deploy to succeed and read the service domain
  - Write `client/api-endpoint.txt` with the backend URL
  - Deploy the `client` folder to Vercel using the Vercel CLI

- To enable this you must add these GitHub Secrets in the repo settings:
  - `RENDER_API_KEY` — your Render API key
  - `RENDER_SERVICE_ID` — the Render service id for the backend
  - `VERCEL_TOKEN` — your Vercel token

Usage:

1. Push to `main` (or trigger workflow manually via Actions → Auto Deploy → Run workflow).
2. Workflow will deploy backend then frontend and populate `client/api-endpoint.txt` automatically.

Security note: The workflow uses secrets stored in GitHub. Do not commit plaintext credentials.

2) Frontend — Vercel

- Go to https://vercel.com and import the same GitHub repo.
- During setup, set the "Root Directory" to `client`.
- No build command needed (static HTML). Vercel will deploy the `client` folder as a static site.
- Before deploying, update `client/api-endpoint.txt` with your Render URL, e.g.:
  https://flash-sale-backend.onrender.com
- Deploy.

3) Run load test from your machine (target deployed backend)

- From your project root, run the load test against the deployed backend (either via env var or CLI arg):

Linux / macOS:
```
SERVER=https://your-backend.onrender.com node loadTest.js
```

PowerShell (Windows):
```
$env:SERVER='https://your-backend.onrender.com'; node loadTest.js
```

Or pass as argument:
```
node loadTest.js https://your-backend.onrender.com
```

4) Quick checklist
- Backend logs on Render should show `Redis connected` and `MongoDB connected`.
- Frontend should show live stock and interact with backend.
- If you hit CORS issues, ensure Render service allows requests from your Vercel domain or set `CORS` to accept all origins (temporary for testing).

5) If you want me to finish this for you
- I can create a Render service and Vercel project if you give me GitHub access (or grant me a deploy key), or you can follow these steps and I will assist debugging.
