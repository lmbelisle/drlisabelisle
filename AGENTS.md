# AGENTS.md: how to work on drlisabelisle.com

These are the house rules for any AI coding agent working in this repository,
including Codex and Claude. Read the whole file before you change anything.

## Who you are working for

The site belongs to Dr. Lisa Belisle. It is her professional home: her
leadership practice (coaching, consulting, fractional medical leadership,
speaking), her physician consultations for patients, and her writing and
broadcasting. She is not a programmer. She reads your summary, not your diff. So:

- Explain what you changed and why in plain language, the way you would tell
  someone who has never opened the code. Analogies are welcome.
- Say clearly what you tested, how you tested it, and what you did NOT test.
- If you are unsure whether something is broken, say so. Do not present a
  guess as a finding.

## The one rule that matters most: never push to `main`

Every push to `main` goes live on drlisabelisle.com right away (GitHub to
Netlify). So:

- Work on a branch and open a draft pull request. Never commit or push to
  `main` directly, and never merge your own pull request. Lisa approves merges.
- Keep each pull request to one topic. Five small fixes with five clear
  descriptions are easier to review than one large one.
- Only one agent works on this repo at a time. If commits appear on `main`
  while you work, mention it in your summary.

## What this site is

Static HTML, CSS and a little vanilla JavaScript, deployed to one Netlify site
(`drlisabelislecom`). Every pull request gets a deploy preview at
`https://deploy-preview-<PR number>--drlisabelislecom.netlify.app`. There is no
framework and no bundler. Do not add one, and do not add npm dependencies
without asking first.

- Preview locally: `python3 -m http.server 8000`, then open
  http://localhost:8000
- Netlify build: `node scripts/build-data.js` (Node 20). With a real Airtable
  key it rewrites `copy.json`, `selected-works.json`, `featured-essays.json`
  and `otw-pieces.json`, then regenerates every page under `writing/`. With no
  key it skips all of that and changes nothing. Do not run it with keys; you
  should not have them, and you must not ask for them.
- `.github/workflows/daily-sync.yml` pings the Netlify build hook once a day.
  Each run is a paid rebuild. Do not make it run more often, and do not
  trigger it, a build hook or a function by hand.

## One address per page (read before adding, renaming or removing a page)

Every page has exactly one public address: the `.html` form
(`/coaching.html`), or `/` for the home page. Canonical tags, `og:url`, the
sitemaps and every internal link use that form.

- `netlify.toml` turns pretty URLs off and holds one forced 301 per page, from
  the short address (`/coaching`) to the `.html` address. When you ADD a page,
  add its rule. When you RENAME or REMOVE a page, keep a 301 from the old
  address to the best new page. Other sites (radiomaine.com, bountifulpath.com,
  LinkedIn) link to `about.html`, `coaching.html`, `consulting.html`,
  `speaking.html`, `writing.html` and `records-review.html`, so never break
  those addresses.
- Never use a forced wildcard such as `/writing/:slug` to `/writing/:slug.html`.
  It also matches the destination and loops.
- **Never redirect `/thank-you`.** The inquiry form posts there, and a forced
  redirect on that path swallows submissions before Netlify can store them.
- After any change to redirects, check on the deploy preview that the short
  address returns 301, the `.html` address returns 200 with the right
  `<title>`, and old addresses reach their page in one hop.

## Forms and email: handle with care

Three Netlify forms carry real leads: `inquiry` (inquiry.html), `taking-stock`
and `leader-identity` (the two self-assessments, captured by hidden forms in
those pages).

- Do not rename a form or any field. Do not change existing option VALUES on
  `inquiry_type` or `budget_status`; change only the visible text.
- Netlify only registers forms it finds in the HTML at deploy time, and only
  while the site setting "ignore HTML forms" is off. If you touch a form, say
  so, so the form list can be checked after merge.
- `netlify/functions/send-result.js` emails assessment results through Resend.
  Its key lives in Netlify environment variables.
- Never submit a form, call a function, or send an email while you test.
- Patients never use the inquiry form. Health information must not go into a
  Netlify form. The patient page offers email and a private upload link only.

## Other sites feed this one

`events.html` and `podcast.html` read `https://radiomaine.com/events.json` and
`https://radiomaine.com/episodes.json` in the browser. Never hardcode an event
or an episode. A wrong event is a data problem in the Radio Maine repo, not
here. If you change how these pages read the feeds, check that they still
render on the deploy preview.

## Files you should not hand-edit

Some files are written by scripts or by Airtable. If you edit them by hand, the
next build overwrites your change. Fix the source, or flag the problem.

- `copy.json`: written by the build from Lisa's Airtable table "Site Copy DLB".
  Any element with a `data-copy-key` attribute shows the Airtable text, not the
  HTML text. If wrong words come from Airtable, report it, and also update the
  HTML fallback so the two agree.
- `selected-works.json`, `featured-essays.json`, `otw-pieces.json`: written by
  the build from Airtable.
- `writing/*.html`: generated by `scripts/generate-selected-works-pages.js`.
  Change the generator, not the pages.
- `love-maine-radio/*.html`: generated by `scripts/build-lmr-archive.js` and
  `scripts/build-lmr-index.js`.
- `sitemap.xml`: generated by `scripts/build-sitemap.js` (run by hand).
- `ff1c2dc006bc8171371c5a4ed8ecdfc6.txt` is the public IndexNow key file. It
  is meant to be public. Do not delete or rename it.

## Shared design, so be careful

`css/styles.css` follows the same brand look as radiomaine.com and
bountifulpath.com (teal #1B7383, gold, cream; Cormorant Garamond and Inter), but
each site keeps its own copy. Point out any visual change in your summary, and
include before and after screenshots if you can. The menu is hardcoded in every
page, so a menu change means editing every page that carries it.

## Search and AI visibility

- Every page keeps a unique `<title>`, a meta description, a canonical tag and
  `og:url` that match its `.html` address, and an `og:image`.
- The Person `sameAs` list (index.html and about.html, identical on both) names
  only pages that ARE Lisa: drlisabelisle.com, drlisabelisle.substack.com,
  substack.com/@drlisabelisle, her LinkedIn, her Doximity CV and her Op-Med
  author page. Shows, the gallery and the Bountiful Path site are linked on the
  pages but never go in `sameAs`.
- `llms.txt` and `ai.txt` describe the site for AI tools. Keep them in step
  with the pages when offerings change.
- Structured data (JSON-LD) must parse, and every FAQ in the schema must match
  a question that is visible on the page.

## Security

- `netlify.toml` sets the security headers and Content Security Policy. Do not
  loosen them, for example by adding `unsafe-eval` or wildcards, without
  explaining exactly why in the pull request.
- Never commit a key, token or `.env` file, and never print one in logs or
  summaries.

## Words on the page

The site is Lisa's professional voice. Treat copy with more care than code.

- Make the smallest wording change that fixes the problem. Do not rewrite
  paragraphs, "improve" the tone, or add new marketing copy. Put any proposed
  wording in the pull request description so Lisa can approve or change it.
- Never invent facts. That includes dates, prices, events, clients, venues,
  credentials, availability ("now open," "coming soon") and counts. If the page
  and reality disagree, show the evidence and let Lisa decide what is true.
- Keep her credential line exactly as written: "triple board-certified in
  Family Medicine, Preventive Medicine, and Health Care Administration,
  Leadership and Management."
- The leadership practice (coaching, consulting, fractional, speaking) never
  shows prices. The approved line is "Engagements are scoped individually."
  The patient page (`records-review.html`) shows its prices on purpose. Do not
  remove them, and do not add prices anywhere else.
- The patient consultations ("Making Sense of Your Health Information": the
  Results Review and the Whole-Record Review) are offered by Lisa in her own
  name, not by Belisle Advisory. Do not connect them to Belisle Advisory LLC.
  Never put any client or patient information on the site.
- Do not name her former employers in page copy. Describe roles instead ("as an
  Associate Chief Medical Officer on the senior leadership team of one of
  Maine's largest health systems").
- Do not call her a keynote speaker. Use "featured talk."
- She is the host of Radio Maine (never "founder and host") and the co-host of
  A Healthy Conversation (never "host").
- House style for any words you do touch:
  - No em dashes. Use commas, colons, periods, or a restructured sentence.
  - "Physician associate," never "physician assistant." "Collaborates with,"
    never "supervises."
  - No sentences beginning with "And" or "But."
  - "Chinese medicine," never "Traditional Chinese Medicine" or "TCM."
  - No AI-forward language ("dive into," "unlock," "harness," "leverage").
  - Never use these words: delve, tapestry, nuanced, foster, seamless,
    transformative, empower, curate.
  - Footer copyright: © 2026 Dr. Lisa Belisle. All rights reserved.
- Do not promote Off the Island (wearemainers.com) as live until a post has
  published.

## File naming for new documents

New notes, reports or reviews you add to the repo use Lisa's naming pattern:
`LDR | YYYY-MM-DD | Description.md`. For example:
`LDR | 2026-12-15 | Accessibility Review.md`. Code files and standard files
(README.md, AGENTS.md, netlify.toml) keep their normal names.

## Before you open the pull request

1. Load every page you changed in the local preview and check it on a
   phone-width screen (about 375px) as well as desktop.
2. Click every link and button you touched.
3. Check the browser console for new errors.
4. If you touched redirects, forms or structured data, run the checks in the
   sections above.
5. Write the summary: what was wrong, what you changed, how you checked it, and
   what is still unverified. If the deploy preview was unreachable from your
   environment, say so plainly.
