# Devpost draft: CVotter Career Agents

This is draft text for the Open Agentic Web Challenge. It is not submitted.

**Project name:** CVotter Career Agents

**Entrant:** Muhammad Muzammil, solo, Pakistan

**Site URL:** https://career.cvotter.com

**Partner site URL:** https://jobs.cvotter.com

## Short summary

CVotter Career Agents helps a job seeker compare a CV with a job ad. The career assistant can also ask a second agent site, Sample Employer Jobs, about sample roles. The visitor must agree before that call. The CV stays on the career page.

## Inspiration

Job seekers often paste a CV into one tool and open job ads in another tab. The open agentic web lets one site ask another site, with the visitor in control. I built two small sites that show that idea with a real task: check a CV, then ask an employer-style site what a sample role needs.

The sample jobs use cities in Pakistan, such as Lahore, Karachi, and Islamabad, plus remote roles. The listings are made up for the demo.

## What it does

On CVotter Career Agents (https://career.cvotter.com) the visitor can:

- Paste a CV and a job ad, or start from the sample text
- Save that text on the page
- See a simple word-match score
- Fill a draft CV from the saved text
- Download the draft only after a confirm step
- Ask the career assistant to do the same work
- Ask the career assistant to contact Sample Employer Jobs, after a consent card

On Sample Employer Jobs (https://jobs.cvotter.com) the visitor can:

- Read four sample roles
- Open one role and see its requirements
- Ask the jobs assistant about those public sample facts

The career site does not send the visitor's name, email, phone number, or full CV to the jobs site. The jobs site shares only public sample job facts with the career site.

The match score is a word overlap on the page. It is not a hiring decision. Neither site can send a real application or promise a job.

## How it uses the open agentic web spec

Each site is a normal web page with:

- `agent-manifest.json`
- a resolved network file
- the official reference runtime, copied unchanged
- a chat box
- AI model settings, so the visitor can paste a key

The career network has two agents. `career_guide` talks to the visitor and can call `career_saver` for a download. It can also call `https://jobs.cvotter.com/sample_employer_jobs` after the visitor agrees.

The jobs network has two agents. `jobs_guide` talks to the visitor and can call `jobs_catalog` for one role's requirements.

Page actions do the real work: read the page, save text, score a match, fill a draft, download a draft, list jobs, and show a job. The download is marked irreversible, so the page asks first.

Public agent files are served with CORS so another site can read them. The jobs site has an action bridge that shares only the public job reads with https://career.cvotter.com.

The chat uses the visitor's own Gemini key. The key stays in the browser and goes only to Gemini.

## How I built it

- HTML, CSS, and JavaScript
- The Open Agentic Web MVP spec and the reference runtime from `cognizant-ai-labs/agentic-web`
- Two sites on different host names, so their browser storage stays apart
- Docker and nginx, so both static sites can run on one small server
- The official Stage 1 checker, `conformance/check_site.mjs`

Both sites pass the Stage 1 checker on the local Docker ports. The checker skipped the real Gemini request because no checker key was set. A free Gemini key can be added later to confirm that Gemini accepts the page request.

## Challenges

- Two sites must use different origins, or a key saved on one site can leak into the other.
- A partner call must ask first, and the request must stay free of private CV details.
- A download must ask first, and it must refuse a stale page version.
- The public files must stay free of API keys.
- nginx must send the same CORS and worker headers as the Pages `_headers` files.

## What is not done yet

- The Devpost form is not submitted.
- The demo video is not recorded.
- Judges cannot chat until they paste a key, unless a free publisher key proxy is added later.

## What I learned

An agent site is useful when the page itself can do the work, and when a second site can answer a narrow public question. Consent, CORS, and a clear "I cannot do that" matter as much as the chat.

## Built with

HTML, CSS, JavaScript, Docker, nginx, Gemini API free tier, Open Agentic Web reference runtime
