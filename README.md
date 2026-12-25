# CVotter Career Agents

This is a local demo for the Open Agentic Web Challenge. It is for job seekers. You paste a CV and a job ad, see a simple word match, and fill a draft CV. The career assistant can also ask a second site, Sample Employer Jobs, about sample roles. It asks you before it does that.

Nothing here is deployed or submitted. The sample jobs are made up. The match score is not a hiring decision. This site cannot send a real job application.

## What you get

- **CVotter Career Agents** at `sites/career`
- **Sample Employer Jobs** at `sites/jobs`
- The official reference runtime, copied unchanged into each site
- A public `agent-manifest.json` and network file on each site
- A Stage 1 check script and saved checker output

The career site has two agents: `career_guide` and `career_saver`. The jobs site has two agents: `jobs_guide` and `jobs_catalog`.

## What you need

- Node.js 22 or newer
- Chrome or Chromium, for the Stage 1 page check
- The official spec repo, cloned into `vendor/agentic-web`

```shell
git clone --depth 1 https://github.com/cognizant-ai-labs/agentic-web.git vendor/agentic-web
```

The two sites use the free Gemini API. A visitor pastes their own Gemini key in AI model settings. The key stays in the browser and is sent only to Gemini. No paid API is used. No card is needed for this local demo.

## Run both sites

From the project folder:

```shell
./scripts/serve-both.sh
```

Then open:

- Career site: http://127.0.0.1:8080/
- Jobs site: http://localhost:8081/

Use those two host names. They keep the two sites on different origins, so a visitor key on one site stays apart from the other.

The page buttons work with no key. The chat needs a Gemini key from [Google AI Studio](https://aistudio.google.com/apikey). Use the free tier. Do not put a key in any public file.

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

Start both sites first. Then run:

```shell
./scripts/check-local.sh
```

That runs the official checker:

```shell
node vendor/agentic-web/conformance/check_site.mjs http://127.0.0.1:8080/ --local-site
node vendor/agentic-web/conformance/check_site.mjs http://localhost:8081/ --local-site
```

`--local-site` is only for a site on this computer. A published site must use HTTPS, and judges will run the checker without `--local-site`.

Saved output is in `conformance-output/`. On this computer both sites ended with:

```text
Result: PASS. The files and the page meet the Stage 1 criteria. The check skipped the real model request (no key was set), so it didn't confirm that a real model accepts the page's requests.
```

The only warning was HTTP on localhost, which the checker allows for local testing. To also confirm that Gemini accepts the page request, set a free Gemini key for the checker only:

```shell
export CONFORMANCE_GEMINI_API_KEY="your-free-gemini-key"
./scripts/check-local.sh
```

Do not commit that key.

## What deploy would need

Deploy is not done. It needs your approval first.

1. Host both site folders on HTTPS, for example two free Cloudflare Pages projects.
2. Keep the `_headers` files so public agent files send `Access-Control-Allow-Origin: *`.
3. Change every local address to the public HTTPS addresses:
   - career `allowed_peers`
   - career partner URL in the network file and HOCON `link_labels`
   - career and jobs page links
   - jobs bridge `callerOrigins`
4. Rebuild each network JSON from its HOCON if you change the HOCON.
5. Run the official checker on both public URLs, with no `--local-site`.
6. Keep both sites live and free through judging, until at least 18 Jan 2027.

Judges need a way to chat. Right now each visitor must paste a key. A later free option is a small proxy that holds your own free Gemini key, with a daily cap. That proxy is not built yet. It must stay on a free tier, with no card and no spend.

## Files to read next

- `docs/devpost-draft.md` — draft submission text
- `docs/demo-script.md` — short script for a video in your own voice
- `conformance-output/career-check.txt` and `conformance-output/jobs-check.txt`
