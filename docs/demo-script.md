# Demo video script

Record this yourself, in your own voice. Keep it under 2 minutes. Show the sites in a browser. Do not use copyrighted music or other people's logos. Do not show a real API key on screen.

You can say the words in your own way. The times below are a guide.

## Before you record

1. Start both sites with `docker compose up -d --build`.
2. Open https://career.cvotter.com and https://jobs.cvotter.com. For a local check, use http://127.0.0.1:8090/ and http://127.0.0.1:8091/.
3. If you want the chat to answer, paste a free Gemini key in AI model settings, then hide the settings panel. Do not leave the key visible.
4. Use a fresh browser profile if an old key is already saved.

## Script

**0:00 to 0:15 — who and why**

"Hi, I am Muhammad Muzammil. This is CVotter Career Agents, my entry for the Open Agentic Web Challenge. It helps a job seeker check a CV against a job ad, then ask a second agent site about sample roles."

Show the career home page.

**0:15 to 0:40 — the page itself**

"The sample CV and job ad are already on the page. I can score a simple word match, fill a draft CV, and download that draft only after I confirm."

Click **Score the match**, then **Fill a draft CV**. Click **Download the draft**, then cancel the confirm box so the video stays short. Say: "The page asks before it downloads."

**0:40 to 1:15 — the career assistant**

"The assistant uses the same page actions. I ask it to score the match and fill a draft."

If the chat is working, send: `Score the match and fill a draft CV.`

Then say: "Now I ask it to contact Sample Employer Jobs. It must ask me first."

Send: `Ask Sample Employer Jobs which sample roles it lists.`

When the consent card appears, pause so the card is readable. Then allow it, and wait for the answer.

Say: "The request asks only about public sample jobs. It does not send my CV."

**1:15 to 1:40 — the second site**

Open https://jobs.cvotter.com.

"This is Sample Employer Jobs. The roles are made up for the demo. I can open a role, and the jobs assistant can explain its requirements."

Click **Show this job** on Frontend Developer. If the chat is working, ask: `What does the Frontend Developer role ask for?`

**1:40 to 1:55 — close**

"Both sites publish an agent manifest and a network file, run the reference runtime in the browser, and pass the Stage 1 checker on my computer. The career site asks before a download and before it contacts the jobs site. Thank you."

Show the career page one last time.

## If the chat has no key

You can still record the page buttons, the download confirm, and the jobs list. Say clearly that the chat needs a free Gemini key. A stronger video shows the consent card and the partner answer, so add a free key if you can, without showing it.
