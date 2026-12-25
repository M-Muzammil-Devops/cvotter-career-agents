# CVotter Career Agents

This is an entry for the Open Agentic Web Challenge. It is for job seekers. You paste a CV and a job ad, see a simple word match, and fill a draft CV. The career assistant can also ask a second site, Sample Employer Jobs, about sample roles. It asks you before it does that.

Public sites:

- Career site: https://career.cvotter.com
- Jobs site: https://jobs.cvotter.com

The sample jobs are made up. The match score is not a hiring decision. This site cannot send a real job application. Nothing here is submitted to Devpost.

## What you get

- **CVotter Career Agents** at `sites/career`
- **Sample Employer Jobs** at `sites/jobs`
- The official reference runtime, copied unchanged into each site
- A public `agent-manifest.json` and network file on each site
- Docker files that serve both sites with nginx
- A Stage 1 check script and saved checker output

The career site has two agents: `career_guide` and `career_saver`. The jobs site has two agents: `jobs_guide` and `jobs_catalog`.

The career site calls `https://jobs.cvotter.com/sample_employer_jobs` after the visitor agrees. The jobs bridge shares public job reads only with `https://career.cvotter.com`.

## What you need

- Docker and Docker Compose, to run the deploy image
- Node.js 22 or newer, for tests and the Stage 1 checker
- Chrome or Chromium, for the Stage 1 page check
- The official spec repo, cloned into `vendor/agentic-web`

```shell
git clone --depth 1 https://github.com/cognizant-ai-labs/agentic-web.git vendor/agentic-web
```

The two sites use the free Gemini API. A visitor pastes their own Gemini key in AI model settings. The key stays in the browser and is sent only to Gemini. No paid API is used. No card is needed.

## Run with Docker

From the project folder:

```shell
docker compose up -d --build
```

Then open:

- Career site on this computer: http://127.0.0.1:8090/
- Jobs site on this computer: http://127.0.0.1:8091/

The container listens on 8080 for the career site and 8081 for the jobs site. Host nginx can route `career.cvotter.com` to `127.0.0.1:8090` and `jobs.cvotter.com` to `127.0.0.1:8091`.

The page buttons work with no key. The chat needs a Gemini key from [Google AI Studio](https://aistudio.google.com/apikey). Use the free tier. Do not put a key in any public file.

A partner call from the local Docker ports still asks the jobs site at `https://jobs.cvotter.com`. That call works after the public HTTPS sites are live.

## Try the pages

On the career site:

1. Leave the sample CV and sample job ad, or paste your own.
2. Click **Save CV** and **Save job ad** if you changed the text.
3. Click **Score the match**, then **Fill a draft CV**.
4. Click **Download the draft**. The page asks before it downloads.
5. To use the chat, open **AI model settings**, paste a Gemini key, and click **Save and start**.
6. Ask: `Ask Sample Employer Jobs which sample roles it lists.`
7. Agree on the card only if you want the career assistant to contact the jobs site. The request must not include your name, email, phone number, or full CV.

On the jobs site you can open a sample role and ask the jobs assistant about it.

## Tests

```shell
node --test sites/career/tests/*.test.mjs
node --test sites/jobs/tests/*.test.mjs
```

## Stage 1 check

Start the Docker sites first. Then run:

```shell
./scripts/check-local.sh
```

That runs the official checker:

```shell
node vendor/agentic-web/conformance/check_site.mjs http://127.0.0.1:8090/ --local-site
node vendor/agentic-web/conformance/check_site.mjs http://127.0.0.1:8091/ --local-site
```

`--local-site` is only for a site on this computer. The published sites must use HTTPS, and judges will run the checker on https://career.cvotter.com and https://jobs.cvotter.com without `--local-site`.

Saved output is in `conformance-output/`. To also confirm that Gemini accepts the page request, set a free Gemini key for the checker only:

```shell
export CONFORMANCE_GEMINI_API_KEY="your-free-gemini-key"
./scripts/check-local.sh
```

Do not commit that key.

## Host nginx on the server

Point the two names at this machine, then proxy:

- `career.cvotter.com` → `http://127.0.0.1:8090`
- `jobs.cvotter.com` → `http://127.0.0.1:8091`

Use HTTPS on the public names. Keep both sites live and free through judging, until at least 18 Jan 2027.

Judges need a way to chat. Right now each visitor must paste a key. A later free option is a small proxy that holds your own free Gemini key, with a daily cap. That proxy is not built yet. It must stay on a free tier, with no card and no spend.

## Files to read next

- `docs/devpost-draft.md` — draft submission text
- `docs/demo-script.md` — short script for a video in your own voice
- `conformance-output/career-check.txt` and `conformance-output/jobs-check.txt`
