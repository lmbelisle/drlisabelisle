# Site audit | 15 December 2026

**Live checks blocked.** The cloud proxy refused HTTPS tunnels (403), including a retry for home. No origin status or redirect count can be inferred. Live headers, previews, third-party downloads, feed success, Google eligibility and Netlify processing remain unverified. No forms, functions, build hooks or workflows were activated by hand.

Checked commit 5e2f9f6 on December 14 UTC. Local Chromium loaded 20 root pages, 59 essays and 46 radio pages at 1280 and 375 pixels with external requests blocked. The writing index is writing.html. There is no writing/index.html. The radio index is love-maine-radio/index.html. Results cover initial rendering and selected interactions, not all data states. Each shared finding label applies to every matching row below.

## A. Search

**Certain · low · needs Lisa.** Titles and descriptions are present and unique. The ledger flags titles of 60+ characters and descriptions outside 120–160 with !. These are editing guides. Review flagged snippets for truncation and preserve historical titles unless approved. Most identify a topic. Inquiry says “Speaking & Consulting” but also accepts coaching. “Taking Stock Assessment”, “Free Guides” and “Remembering” rely on context for audience. Consider naming the intended reader.

**Certain · medium · needs Lisa.** All canonicals exist. Both URL tags for the radio index, the sitemap, podcast link and episode footers use /love-maine-radio/ while the short index rule targets /love-maine-radio/index.html. Verify directory index behavior before standardizing both radio generators, podcast and sitemap on one final address. Avoid a loop. No other static short page destinations, missing local paths or missing linked page IDs found.

**Certain · low · clear-cut.** thank-you.html lacks og:url. Mirror its canonical without changing routing. **Certain · low · needs Lisa.** Privacy and thank-you lack og:image. Decide whether to give these noindex pages share cards.

**Certain · high · needs Lisa.** All 59 current essay aliases have explicit rules, but scripts/build-data.js ends after page generation and netlify.toml is static. New pieces get no rule. Approve a deployment strategy. Generate exact forced 301 lines for new slugs from validated output files. Netlify reads _redirects before TOML, so preserve the domain overrides ahead of essay rules, avoid duplicates, never use a forced wildcard, exclude /thank-you and check hostnames, queries and old aliases on preview.

**Certain · high · clear-cut.** sitemap.xml parses and covers all 123 indexable pages exactly once. No listed noindex page or configured redirect source. A disposable run of scripts/build-sitemap.js produced 113 URLs. Restore the ten missing STATIC entries from the XML (consulting, coaching, leader-identity, taking-stock, before-you-go-on-camera, guides, records-review, both AI guides and inquiry), preserving metadata. Require a repeatable rebuild.

**Likely · medium · needs Lisa.** Eight root dates repeat 2026-04-26 despite later edits (home history includes December 14), 46 radio dates repeat June 17, and essays use original publication dates. No future dates. Use verified significant edits or omit unsupported dates. Yes, run the corrected generator after successful essay generation once refresh failure and deletion policy are agreed. It also rewrites the noscript list in writing.html.

**Certain · medium · clear-cut.** All 15 image files exist but the sole parent in image-sitemap.xml is /. Keep the portrait there and also on About. Map littlejohn-bay to About, coast-sunset, pag-painting and maine-boat to Events, lisa-mic, rm-logo and ahc-mills to Podcast, all three speaking photos to Speaking, and littlejohn-dock-summer, three-generations and our-daily-tread to Writing. Remove maine-sunrise from this index because it only appears in social metadata. Preserve files and remaining captions.

**Certain · low · clear-cut.** robots.txt permits crawling and advertises sitemap.xml only. Add the image sitemap declaration already in ai.txt. Privacy and thank-you alone have noindex, follow.

**Certain · medium · needs Lisa.** One h1 on every page. Review section hierarchy at the jumps in the ledger. FAQ headings follow h1 directly on several pages, Podcast has a conditional h3 and Writing archive rows use h4 after h2. Promote headings or identify the intended parent section.

Static and rendered anchors were checked against local paths. All HTML returned 200 locally. The remote HEAD batch covered sitemap URLs and top-level links including 111 distinct off-site URLs and resources. All were blocked. Retest from an allowed network for 4xx, 5xx and multiple hops. Mail, phone and future API destinations were not activated.

## B. Search assistants and structured data

124 JSON-LD blocks parsed. All 34 marked questions and answers across eight pages matched rendered wording after punctuation and spacing normalization. Breadcrumbs have ordered positions, names and intermediate destinations. No definite required-field failure found in these local checks. The ledger screens every page by type, not a hosted Google test. FAQ eligibility depends on site authority. Service, WebPage, RadioSeries and HowTo alone do not promise a Google feature. The two noindex utility pages omit markup.

**Likely · medium · needs Lisa.** Article rows in the ledger lack a recommended image on at least one article. Choose representative licensed imagery and supply verified modification dates where known. Check resolution of author references. The home ProfilePage links to a local Person node. Review dual Person/Physician typing on home and About because Physician can mean a medical practice. Consider breadcrumb trails before adding matching markup to essays or the radio index.

**Certain · medium · needs Lisa.** Home and About agree on Person name, job title, URL and six sameAs links. Home defines WebSite. Home and Consulting agree on Belisle Advisory LLC identity, URL and sameAs. Consulting's OfferCatalog omits group programs included in its FAQ. Speaking lists “The Integrated Physician” alongside the three topics named on home and marks past venues as services. Confirm topics and separate past appearances from bookable services. Review the older home ProfilePage name ending “Writer, Host, Teacher”.

### What an assistant can quote

- Identity (home): “Lisa Belisle, MD, PhD, MPH, MBA, is a physician executive, triple board-certified in Family Medicine, Preventive Medicine, and Health Care Administration, Leadership and Management.”
- Systems (Consulting): “She coaches physicians stepping into leadership and is available as a fractional chief medical officer.” Its FAQ adds “Physician leadership coaching, fractional medical leadership, team facilitation and dyad alignment, leadership programs for groups, AI governance in clinical settings, and virtual-care strategy.”
- Speaking (home): “Yes. Lisa speaks to physicians and health system leaders on three subjects: leading through change, AI in physician leadership and women in medicine.”
- Patients (Contact): “Lisa offers two physician consultations: the Results Review and the Whole-Record Review.” Under Making Sense of Your Health Information, ai.txt says “They are provided in her own name as a physician and are not part of Belisle Advisory LLC.” The patient Service points to #person. No equally explicit separation sentence found on the patient page.
- Location (home): “Lisa Belisle lives and works on Littlejohn Island, off the coast of Maine.”
- Professional contact (Consulting): “Send a note to lbelisle@littlejohnisland.me describing your situation, what you want to change, and your timeline.”
- Records Review: “To ask about a review, write to me at lbelisle@littlejohnisland.me. Please do not send records by email.”

**Likely · medium · needs Lisa.** Confirm facts before adding any answers.

Reader | Answered plainly | No clear answer found
---|---|---
Physician | How long does coaching run? Coaching describes six sessions over about three months for a focused block. | Can my employer sponsor it and what would it learn?
Health system | Can she cover a transition or facilitate a dyad? Yes, Consulting covers both. | How many days per month could she commit?
Organizer | What topics and how do I inquire? Speaking gives examples and contact details. | What travel arrangements and minimum notice are required?
Patient | Who qualifies? Adults in Maine at the call, sending their own records. | Who legally provides this service? Clearer in ai.txt than on the patient page.

**Certain · medium · needs Lisa.** llms.txt lines 24 and 71 claim 83 pieces. selected-works.json reports 62 and 59 have mirrors. Confirm the intended corpus and source the count from it. The site map section omits direct coaching, inquiry and both assessment links. ai.txt lines 32–37 omit group programs, dyads, AI governance and virtual care. Add approved coverage and pathways. Both files use final filenames for local pages. ai.txt uses Jeff, podcast.html uses Jeffrey Barkin. Confirm preferred form. Records Review names two board certifications while About lists three, possibly deliberate emphasis. Distinguish licensing in Maine, Ohio and South Carolina from current Maine-only availability. No conflicting records instructions found.

## C. Accessibility

**Certain · medium · needs Lisa.** CSS colors on #FEFCF9 give body #1E1D1B 16.45:1, secondary text and nav links #5A5854 6.93:1, teal links and reversed .btn-lg 5.36:1. Muted #9A9690 gives 2.87:1, below 4.5 for small .hero-creds and .page-header-eyebrow. Darken secondary labels and check both cream backgrounds. Photos, transparency and every interactive state need visual review.

**Certain · medium · clear-cut.** writing.html:1646 uses a Search span beside #archive-search. Associate the existing text with a label. No other initially exposed input, select or textarea lacked a label or ARIA name. Hidden assessment capture fields are separate. Later steps need assistive testing.

**Certain · high · needs Lisa.** Home desktop Tab reached both groups and all links with native outlines. After Enter and Escape on each group aria-expanded was false but :focus-within kept it visible (styles.css:32). At 375px Enter on Menu then Tab went to The Bountiful Path, skipping the newly opened links earlier in the DOM. Menu lacks aria-expanded. Remembering omits main.js. Agree on disclosure behavior, synchronize keyboard, touch and spoken state, close on Escape and direct focus predictably. No confirmed hover-only menu destination. Search replaces its outline with a border, inquiry adds a ring. Check visibility with assistive technology. Speaking's YouTube frame has a descriptive title. Language and viewport are set throughout.

## D. Performance and mobile

**Certain · medium · clear-cut.** Add real width and height for undimensioned local images in the ledger and lazy-load only clearly lower images (About bay, Events painting/boat/emblem, Podcast group and Writing family/book). Preserve above-fold loading and responsive crops. CSS ratios already mitigate some risk. No measured shift score.

**Likely · medium · needs Lisa.** Remote Writing thumbnails lack intrinsic dimensions. Podcast's hidden empty alt receives the episode title or fallback with the image. Supply verified feed sizes and review title-only art descriptions. Local content images have alt text. Decorative backgrounds need no alt. Review compressed responsive versions of these files over 400,000 bytes before replacing originals:

- ahc-mills.jpg (2,142,962 bytes)
- coast-sunset.jpg (1,025,206 bytes)
- lisa-mic.jpg (402,979 bytes)
- littlejohn-bay.jpg (1,778,093 bytes)
- littlejohn-dock-summer.jpg (2,286,410 bytes)
- love-maine-radio/img/dlrh-logo.png (557,784 bytes)
- maine-boat.png (691,422 bytes)
- photo.jpg (652,932 bytes)
- three-generations.jpg (1,208,967 bytes)

**Likely · low · needs Lisa.** No initial horizontal overflow or uncaught page exceptions at either width. Remote fonts, successful feeds and later states could change layout. Home and similar heads load local CSS and Google Fonts CSS before paint. main.js and newsletter-slidein.js are deferred, analytics async, copy.js synchronous near the end. Review font subsets and caching before changing typography. Largest local scripts and images are identified below. Remote transfer sizes unknown.

## E. Security and headers

**Certain · medium · needs Lisa.** netlify.toml sets HSTS with subdomains, nosniff, SAMEORIGIN, restricted permissions, referrer and opener policies. CSP limits framing and form actions to self but permits any HTTPS script and inline script/style, as well as broad HTTPS connections and frames. Inventory analytics, Google Fonts, YouTube, Substack images and Radio Maine before narrowing hosts. Trial a report-only policy and externalize or hash inline code first. Retain base-uri self and object-src none. Ledger inline counts exclude JSON-LD. Removing inline permissions today would affect the early JS class switch, analytics initialization, navigation, reveal logic, conditional inquiry fields, assessments, archives and feed updates. Inline style attributes would also need migration. Google Analytics is optional for rendering and appears even on sensitive pathways. Confirm its purpose and privacy scope before removal. No other clearly unnecessary external script established.

## F. Forms and feeds

**Unsure · high · needs Lisa.** inquiry.html:112 literally declares POST /thank-you.html, not /thank-you. The latter has no redirect rule. Hosting may normalize the path. Confirm effective handling via existing deployment records before any change. Never force either form path. AGENTS.md gives form names and selected field constraints, not a full historical field dictionary. DOM inventory follows, excluding unnamed buttons and collapsing duplicate options. Both assessments have hidden capture forms with no explicit action and their scripts POST to / and separately reference send-result. Registration, delivery and past submissions unverified.

- inquiry in inquiry.html — form-name, bot-field, name, email, organization, inquiry_type, coaching_start, date_or_timeline, audience, audience_size, format, budget_status, what_you_want_to_change, referral_source
- taking-stock in taking-stock.html — form-name, bot-field, name, email, referral_source, archetype, strength_band, section_a_answers, energy_gives, costs_most, off_white_coat, next_chapter
- leader-identity in leader-identity.html — form-name, bot-field, name, email, referral_source, archetype, strength_band, section_a_answers, effective_leaders, ineffective_leaders, engaged_experience, role_models

events.html:264 reads https://radiomaine.com/events.json and leaves discovery links in place on rejection. podcast.html:339 reads https://radiomaine.com/episodes.json and leaves the latest section hidden on failure. Neither raised an uncaught exception with blocked requests. No live data tested.

## Page ledger for A–F

Lengths are title / description. Jump shows skipped DOM levels. Types include nested entities of search interest. Article flags the image recommendation above. Scripts show the largest known local file or inline block in bytes, followed by the number of executable inline blocks affected by stricter policy. Images show the largest local img source in bytes, then all local images missing dimensions. Remote assets and CSS backgrounds are excluded from size rankings.

Page | Lengths | Jump | Schema | Script / inline count | Image / missing sizes
---|---|---|---|---|---
about.html | 94! / 173! | 1→3 | Person, AboutPage, FAQPage, BreadcrumbList | 6727 js/newsletter-slidein.js / 3 | 1778093 littlejohn-bay.jpg / photo.jpg, littlejohn-bay.jpg
before-you-go-on-camera.html | 47 / 229! | – | WebPage, BreadcrumbList, HowTo | 6727 js/newsletter-slidein.js / 3 | – / –
coaching.html | 53 / 151 | 1→3 | WebPage, Service, FAQPage, BreadcrumbList | 6727 js/newsletter-slidein.js / 3 | – / –
consulting.html | 62! / 156 | 1→3 | Organization, WebPage, Service, FAQPage, BreadcrumbList | 6727 js/newsletter-slidein.js / 3 | – / –
contact.html | 32 / 198! | – | ContactPage, BreadcrumbList | 6727 js/newsletter-slidein.js / 3 | – / –
events.html | 82! / 164! | – | WebPage, BreadcrumbList, EventSeries | 6727 js/newsletter-slidein.js / 3 | 1025206 coast-sunset.jpg / coast-sunset.jpg, pag-painting.jpg, maine-boat.png, bp-icon.jpg
guides.html | 35 / 194! | – | CollectionPage, BreadcrumbList, ItemList | 6727 js/newsletter-slidein.js / 3 | – / –
index.html | 102! / 249! | 1→3 | Person, Organization, WebSite, ProfilePage, FAQPage, RadioSeries | 6727 js/newsletter-slidein.js / 3 | 652932 photo.jpg / –
inquiry.html | 53 / 181! | – | ContactPage, BreadcrumbList | 4557 js/main.js / 3 | – / –
leader-identity.html | 50 / 217! | – | WebPage, BreadcrumbList | 21367 inline / 4 | – / –
love-maine-radio/als.html | 46 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/beginnings.html | 51 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/caring-for-community.html | 63! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/chartering-education.html | 64! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/david-driskell-artist.html | 60! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/deep-blue-sea.html | 57 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/designing-maine.html | 58 / 200! | – | Person, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/dr-betsy-johnson-mainehealth-aco.html | 72! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/emotional-intelligence.html | 65! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/family-transitions.html | 60! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/first-lady.html | 53 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/fletcher-kittredge-founder-and-ceo-of-gwi.html | 80! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/following-bliss.html | 58 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/gary-lawless-gulf-of-maine-books.html | 71! / 200! | – | Person, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/healthy-lungs.html | 55 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/heartfelt.html | 52 / 200! | – | Person, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/higher-education.html | 58 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/index.html | 35 / 180! | – | CollectionPage, RadioSeries | – / 0 | 75398 /love-maine-radio/img/lmr-logo.png / –
love-maine-radio/john-paul-caponigro-visual-artist.html | 72! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/jud-knox-ceo-of-york-hospital.html | 68! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/judy-camuso-maine-department-of-inland-fisheries-and-wildlife.html | 100! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/kid-collaboration.html | 60! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/life-as-art.html | 54 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/lori-parham.html | 49 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/marshall-taylor.html | 53 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/medicine-islands-education.html | 72! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/meditation.html | 52 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/multiple-sclerosis-understanding-hope.html | 84! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/music-memory.html | 57 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/nat-may.html | 45 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/new-beginnings.html | 57 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/personality-place.html | 62! / 200! | – | Person, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/plenty.html | 48 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/prioritizing-peace.html | 61! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/raymond-brunyanszki-camden-harbour-inn.html | 77! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/shane-diamond-speak-about-it.html | 67! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/shay-stewart-bouley-black-girl-in-maine-media.html | 84! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/summer-chapels.html | 57 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/suzette-mcavoy-executive-director-at-the-cmca.html | 84! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/tales-of-tragedy-triumph.html | 70! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/the-art-of-ashley-bryan.html | 66! / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/the-giver.html | 52 / 200! | – | Person, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/tracy-guerrette.html | 53 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/trailblazers.html | 56 / 200! | – | Person, Organization, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/vanessa-seder-food-stylist-recipe-developer.html | 84! / 200! | – | Person, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
love-maine-radio/voice.html | 46 / 200! | – | Person, WebPage, BreadcrumbList, PodcastSeries, PodcastEpisode | – / 0 | – / –
podcast.html | 67! / 232! | 1→3 | Person, WebPage, BreadcrumbList, PodcastSeries, RadioSeries | 6727 js/newsletter-slidein.js / 3 | 2142962 ahc-mills.jpg / lisa-mic.jpg, rm-logo.png, ahc-mills.jpg
privacy.html | 33 / 158 | – | none | 4557 js/main.js / 3 | – / –
records-review.html | 62! / 154 | – | WebPage, MedicalWebPage, Service, FAQPage, BreadcrumbList | 4557 js/main.js / 3 | – / –
remembering.html | 30 / 124 | – | CollectionPage, BreadcrumbList | 6727 js/newsletter-slidein.js / 2 | – / –
speaking.html | 62! / 280! | 1→3 | WebPage, Service, FAQPage, BreadcrumbList | 6727 js/newsletter-slidein.js / 3 | 110319 speaking-microphone.jpg / speaking.jpg
taking-stock.html | 47 / 273! | – | WebPage, BreadcrumbList | 22314 inline / 4 | – / –
thank-you.html | 28 / 31! | – | none | 4557 js/main.js / 3 | – / –
when-a-patient-brings-an-ai-answer.html | 58 / 301! | – | WebPage, Article, FAQPage, BreadcrumbList | 6727 js/newsletter-slidein.js / 3 | – / –
writing/a-legacy-of-healing-the-belisle-familys-journey-in-medicine.html | 97! / 224! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/a-perfect-cup-of-tea.html | 56 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/all-saints-by-the-sea.html | 57 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/ashley-bryan.html | 48 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/at-home-on-hawk-ridge.html | 57 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/beauty-and-the-brain.html | 56 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/bigelow-laboratory.html | 54 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/bill-caron-and-mainehealth-better-care-for-maine-people-through-partnerships.html | 113! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/boothbay-wiscasset-damariscotta.html | 70! / 240! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/building-balance.html | 52 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/camp-sunshine.html | 49 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/clams-and-community.html | 55 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/deep-blue.html | 45 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/do-as-i-say-and-as-i-do.html | 59 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/elizabeth-drucker.html | 53 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/enjoying-the-royal.html | 54 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/eric-hopkins.html | 48 / 240! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/fit-tech.html | 44 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/from-doctor-to-patient.html | 58 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/frozen-face-off.html | 51 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/full-plates-full-potential.html | 63! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/global-villages-51.html | 55 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/green-grass-blue-waters.html | 60! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/growing-community.html | 53 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/health-care-practitioners-are-human-too-why-dont-we-act-like-it.html | 103! / 80! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/hospitality-for-all-creatures-great-and-small.html | 82! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/island-harvest.html | 50 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/joan-benoit-samuelson.html | 57 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/jon-imber-creating-art-with-als.html | 68! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/kitchen-table-wellness.html | 58 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/maine-adaptive-sports-and-recreation.html | 72! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/md-mph-mba-and-phd-how-my-degrees-have-informed-my-practice.html | 99! / 240! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/medicine-at-the-museum.html | 58 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/no-man-is-an-island-the-sunbeam-v-and-the-maine-seacoast-mission.html | 101! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/ogunquit.html | 44 / 239! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/olympian-julia-clukeys-camp-for-girls.html | 74! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/open-slopes.html | 47 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/quisisana-summer.html | 52 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/race-day.html | 44 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/redefining-ideal.html | 54 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/road-to-m-d-long-and-winding.html | 65! / 181! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/room-to-write.html | 49 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/royal-river-natural-foods.html | 61! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/saint-josephs-college.html | 58 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/scott-horty.html | 47 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/share-the-inspiration-ciee.html | 63! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/shawn-mclaughlin.html | 52 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/special-surfers.html | 51 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/stone-mountain-arts-center.html | 62! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/sugarloaf-charity-summit.html | 60! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/sugarloaf-ski-patrol.html | 56 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/sun-sand-sweat-sky.html | 58 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/tae-chong-helping-new-mainers.html | 66! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/the-importance-of-developing-our-leadership-skills-as-clinicians.html | 100! / 240! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/the-sporting-life.html | 53 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/the-sugarloaf-way.html | 53 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/the-vital-importance-of-clinician-collaboration.html | 83! / 51! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/university-of-new-england-college-of-dental-medicine.html | 88! / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing/women-in-training.html | 53 / 201! | – | Article | 4557 ../js/main.js / 2 | – / –
writing.html | 93! / 227! | 2→4 | Organization, CollectionPage, Article, BreadcrumbList, Book, ItemList | 15175 inline / 5 | 2286410 littlejohn-dock-summer.jpg / littlejohn-dock-summer.jpg, three-generations.jpg, our-daily-tread.jpg
youve-asked-ai-a-health-question.html | 69! / 227! | – | WebPage, MedicalWebPage, Article, FAQPage, BreadcrumbList | 6727 js/newsletter-slidein.js / 3 | – / –

## G. House style

**Certain · low · needs Lisa.** writing.html:1335–1338 describes the same dock photo as “Summer evening” in alt text and “Summer morning” in its caption. Verify the time or omit it in both.

**Certain match · low · needs Lisa** for wording, punctuation and price candidates below. **Unsure · medium · needs Lisa** for possible employer references. Verify the relationship before editing. Many are about other people, teaching, original quotations or historical publications. Dollar amounts may be narrative, not offers. Preserve accurate originals and intentional patient prices. Review flagged sentences with Lisa and change approved wording at its source, including Airtable where applicable. No leadership fee found. The register includes visible text, descriptions, alternative text and the two AI files, with duplicates within each file suppressed. Sentence boundaries are approximate. Sentence-opening And and But were screened only on root pages and AI files to avoid treating conversational starts in archived material as editorial defects. No verified roster of former employers was available.


### about.html

- She is writing a memoir centered on her relationship with her late father, Charles Belisle, MD, a family physician who practiced for nearly fifty years at Maine Medical Center’s Family Medicine Residency Program.
- Resident Teaching Award, Maine Medical Center
- She has taught at Tufts University School of Medicine, Larner College of Medicine, the University of New England College of Osteopathic Medicine, Maine Medical Center’s Family Medicine Residency, and St.

### coaching.html

- And she has sat inside health systems deciding who to bring in, which is the view her clients need as they step into visibility and authority.

### love-maine-radio/als.html

- "Are you willing to do the work necessary on yourself in order to better tend to the people that you're serving?" — Ron Hoffman, Compassionate Care ALS

### love-maine-radio/beginnings.html

- I kind of stood as the gate when one of them subsequently lost a parent and said, 'I've been down that road.'" — Elizabeth Peavey, Maine essayist

### love-maine-radio/caring-for-community.html

- And so I was very interested in sort of the big issues helping people get healthier originally." — Deborah Deatrick
- Deborah Deatrick, senior vice president of community health education at MaineHealth, and Dr. Kathleen Fairfield of the Maine Medical Center Shared Decision-Making Program joined Dr. Lisa Belisle on Love Maine Radio for a conversation about Maine's community wellness programs.
- Deatrick described the long arc of MaineHealth's community health work, from Raising Readers to colorectal cancer awareness, and the systems built to keep families and neighborhoods healthier upstream of the clinic.
- Dr. Belisle reflected on her own family medicine training at Maine Medical Center in 1996, when patient information still lived in paper charts, and the way systems both serve and sometimes constrain individualized patient care.
- Learn more through our discussions with Deborah Dietrich, Senior Vice President of Community Health Education at Bain Health, and Dr. Kathleen Fairfield of the Maine Medical Center Shared Decision Making Program.
- When I began family medicine training at the Maine Medical center in 1996, our patient information was kept in paper charts.
- Fortunately, we've moved into the modern age and electronic patient information is now readily available at the Maine Medical center and in most medical settings across the state.
- As a family physician and traditional Chinese medicine practitioner for many years, I've learned a few things along the way and I like to write about these on a regular basis.
- I remember as a Young resident in family medicine at Maine Medical center coming to talk to you.
- What are some of the initiatives that you've been involved in through Maine Health or through some of the work that you've done in other public health spheres in mainehealth?
- And from the First Tooth is a program that MaineHealth has gotten behind to address that issue from early on.
- clinical investigator at Maine Medical Center.
- So I'm a primary care general internist at Maine Medical center in the clinics and I have a small patient panel and I also supervise residents in International Clinic.
- MaineHealth has been part of a grant that Dr. Neal Corson and myself have had in working on throughout the MaineHealth system with many practices trying to engage primary care practices and shared decision making along with their patients.
- We're also doing a pilot in medical clinic at Maine Medical center where we're using an iPad and doing some point of contact care decision aids where a physician or a nurse practitioner during the office visit can say, hey, would you like to look at a decision aid right now after your visit?
- Maine Medical center and Maine Medical Center Research Institute has been very supportive of my research and has allowed me to kind of do everything part time, take care of patients and do teaching and do research and that.
- They can visit the MaineHealth website, which has a lot of materials about the things that we're doing with shared decision making.
- I think it's been a while since I've seen you, so to know that you've gotten your doctorate in public health and you're a successful medical doctor and associate Chief of Medicine, Clinical Investigator at Maine Medical Center.
- Also referenced: MaineHealth · Maine Medical Center
- Deborah Deatrick, senior vice president of community health education at MaineHealth, and Dr. Kathleen Fairfield of the Maine Medical Center Shared Decision-Making Program joined Dr. Lisa Belisle on L

### love-maine-radio/chartering-education.html

- "Let's shake things up and let's look at place based learning." — Susan Conley
- And so how would I ever fit in, you know, because the social parameters are so delicate and nuanced, you know, in ninth grade and we forget that, I think, as adults.
- Let us work with your doctors to find the right product for you and empower you to be the best and most educated you you can be.
- We're able to eventually bring 2.4, 2.5, maybe $3 million of economic activity to a very small town.

### love-maine-radio/david-driskell-artist.html

- I want to learn something every day, and I think that will prolong whatever creative longevity I have." — David Driskell

### love-maine-radio/deep-blue-sea.html

- If I have any advice, that's what it would be." — Alan Lishness
- I came on board 26 years ago and was hired for one year to raise $6 million to build an aquarium.
- And in this particular year, he has sold $1.5 billion worth of licensed Ninja Turtle products.
- I said, well, that would be about $150,000.
- And it was really, really expensive and it cost $1,500 and a whole bunch of money every month, but you could make telephone calls from your car.
- So it's a $33 million facility covering on this 64 acre site.

### love-maine-radio/designing-maine.html

- I've literally had this plan since the beginning, and you plant seeds into the universe, like what you really, really want." — Erin Flett

### love-maine-radio/dr-betsy-johnson-mainehealth-aco.html

- Dr. Betsy Johnson, MaineHealth ACO
- So as a community, and I think about that in Maine as a community, how do we come together differently than we have already?" — Dr. Betsy Johnson
- Dr. Betsy Johnson, president and CEO of the MaineHealth Accountable Care Organization, joined Dr. Lisa Belisle on Love Maine Radio for a conversation about the administrative side of medicine and the long arc of health-care reform.
- Dr. Betsy Johnson is the President and CEO CEO of Maine Health Accountable Care Organization at MaineHealth Just up the street.
- Then, you know, it's this really complex system that as a doctor or, you know, nurse practitioner or physician assistant, it's not so easy to kind of get in there and say, okay, so how do I get this person a ride more frequently to get fresh fruits and vegetables?
- I mean, I've seen this firsthand when somebody else other than just a doctor, nurse practitioner, physician assistant is there at the one time visit every two months.
- Also referenced: MaineHealth Accountable Care Organization
- Dr. Betsy Johnson, president and CEO of the MaineHealth Accountable Care Organization, joined Dr. Lisa Belisle on Love Maine Radio for a conversation about the administrative side of medicine and the

### love-maine-radio/emotional-intelligence.html

- There was only one way this would work for me, is I had to decide 100%, with all my heart and just keep on keeping on, no matter what." — Michael Chase

### love-maine-radio/family-transitions.html

- "I think the three of us probably came from a to it from different directions, but all with the same concern, which primarily I think is that when families go through the transition of divorce, it's really the kids that are vulnerable or most vulnerable." — Dana Cleaves
- And I hope that by listening to Kathryn Miller, Dana Cleaves, and Peg Libby, you'll gain some insight into ways that you can foster resilient children and help your family move forward in a stronger way.
- And of a $380,000 budget, only 80,000 is covered by course fees.
- So we raise $300,000 a year.

### love-maine-radio/first-lady.html

- And that was incredible, amazing advice, and it was quite a relief." — Mary Herman, recalling advice from Polly Curtis on becoming Maine's First Lady
- And I really did go door to door with my mom and her white packet of names to ask for 10, 15, $20 based on last year's contribution.
- And David said, and I'll pay you $200 per dispatch.

### love-maine-radio/fletcher-kittredge-founder-and-ceo-of-gwi.html

- So I used to come back in the summer when I was a little, little kid." — Fletcher Kittredge
- In the last 20 years, GWI has grown to 55 employees and $16 million in annual revenue.

### love-maine-radio/following-bliss.html

- But I think the satisfying good life is to slow it down and look inward and say, what is it?" — Jane Dahmen
- Now they have a big Maine Medical center as a big, beautiful building across the way.
- And our rent was $125 a month for the first year, and then it went up by like 10% a year for the first five years.
- But right around the corner at the tip of Kennedy park was this cute little spot, $125.
- When my dad died, I had a $15,000 endowment or whatever inheritance, and I plopped it all down on that building.
- You know, whether you want, you have $5 to come into a.
- We do it now, but when we have the bigger space, bigger performance hall, $5 to go to a show.
- This great grant for $250,000 to redesign the other side of the building in place as we had the parish hall and it collapsed, so we had to take it down.
- It was $17 million price tag.
- So we went back to the drawing board, and now we've redesigned a beautiful modern building with some historic attributes that has a relationship to the parish hall, and we've reduced the price by $10 million.
- It's a $7 million project.
- So they're gonna have to, they're gonna have to go maybe, maybe for a little bit more than $50.
- She was given, or Colby College was given, a 500 piece collection from Peter and Paula Lunder recently worth over $100 million or some ungodly thing.

### love-maine-radio/gary-lawless-gulf-of-maine-books.html

- Kate says that the farm grew words and not crops." — Gary Lawless

### love-maine-radio/healthy-lungs.html

- We now know that tightness in the chest was actually ozone pollution that we were inhaling." — Ed Miller
- It raises almost $2 million.
- So it's really a source of pride for Maine and for the ALA of the Northeast that this event has been going on as long as it has, that it has grown from the first group of 100 people that raised $50,000 and rode the last day, rode 100 miles from Pittsfield to Bar harbor in the rain.

### love-maine-radio/heartfelt.html

- You know, I think it definitely relates to life and how we live our life on the island." — Kate Shaffer
- So our church was doing a campaign to raise $5 million.

### love-maine-radio/higher-education.html

- And I think that's what it's." — Campbell Belisle Haley
- No, they make, the people who work in the city dump make around $10 a day.
- A single working person collecting garbage, collecting plastic, collecting metal will make about $10 in any given day.

### love-maine-radio/index.html

- Dr. Betsy Johnson, MaineHealth ACO

### love-maine-radio/john-paul-caponigro-visual-artist.html

- "The photograph is both a window and a mirror." — John Paul Caponigro
- And I realized that one of my contributions and one of the clearest ways that I can see my contribution right here, right now, is to empower other people.
- I would hope that as an educator, I can help people live more creative lives and then empower them to make their own authentic contributions.

### love-maine-radio/jud-knox-ceo-of-york-hospital.html

- I Think as caregivers, as carers we are evolving in that way, and it's improving." — Jud Knox
- And the physicians, nurse practitioners, physician assistants that I know, all want to do the right thing to help other people.
- The other thing that I feel optimistic about is something that I heard somebody else who studies medical education speak about in a talk he gave to the first year main track students that work with Tufts and also Maine Medical Center.

### love-maine-radio/judy-camuso-maine-department-of-inland-fisheries-and-wildlife.html

- "It varies, I would say, in my experience, people just love wildlife, and so they love hearing about all the various projects that we work on." — Judy Camuso

### love-maine-radio/kid-collaboration.html

- "Behaviorally challenging kids are challenging because they're lacking the skills to not be challenging." — Dr. Ross Greene
- Beginning on March 6, I will be offering a Qigong based wellness program for six weeks that incorporates instruction on healing foods and health from a traditional Chinese medicine perspective.
- And the natural course of action will produce a child who wants to earn the responsibility to work and in turn save enough money to buy a car that they can own and leverage into a job that allows them to leave home so they can get away from the responsibilities of taking care of your house.
- So if the adult is good with cutting all labels out of clothing, good with having the kid wear seamless socks or no socks at all, we don't have an unsolved problem.

### love-maine-radio/life-as-art.html

- Keep the balance — trust, don't rust, love." — Eric Hopkins
- That that's really, really important for them to know and believe and to help them foster that self confidence and they're going to look in the mirror and they're going to be focused on different things.

### love-maine-radio/lori-parham.html

- And what I love about Ageless Maine is the opportunity to profile some of these people in Maine who may be 70, 80, 90, but are still active or engaged in giving back." — Lori Parham
- Many people don't understand that in retirement, just to cover health care costs, you need as much as $250,000 in savings.

### love-maine-radio/marshall-taylor.html

- "Family are the friends you make along the way." — Marshall Taylor
- And each year we sort of have a better group who are more cohesive and can foster each other in a better way.

### love-maine-radio/medicine-islands-education.html

- "It all goes back to improving population health in the state of Maine." — Dr. Peter Bates
- Scott Planting and Sharon Daley of the Maine Sea Coast Mission, alongside Dr. Peter Bates and India Stewart of the Maine Medical Center Tufts University School of Medicine program, joined Dr. Lisa Belisle on Love Maine Radio to consider how Mainers access medical care across a varied geography.
- We speak with several individuals who are rising to this Scott Planting and Sharon Daly of the Maine seacoast mission and Dr. Peter Bates and India Stewart of the Maine Medical Center Tufts University School of Medicine Medical School Program.
- The first individual is Dr. Peter Bates, who serves as Maine Medical Center Senior Vice President of Academic Affairs, Chief Academic Officer and the Academic Dean for the Maine Medical Center Tufts University School of Medicine Medical School program.
- I would love to have the opportunity to do my residency program here, but it's a very competitive field, and Maine Medical center has.
- And just working with the staff at Maine Medical Center.
- And I think to see Maine Medical center kind of blossom as an academic health center, be highly regarded in the Tufts community, which is a premier medical school, and seeing that this is something we can do and do very, very well has actually been a really nice surprise, perhaps, but definitely a nice outcome.
- And I know that the University of Maine system has really upped its game, just as you're saying Maine Medical center has.
- And there's an excitement about it, you know, with the honors college at the University of Maine and the biology and the biochemistry departments and all the research going on and Maine Medical Center.
- We've raised over $30 million, and I think that's been a great feature of the program.
- $30 million, that's.
- They can go to the Tufts University website and go into the School of Medicine and find the main track program and they can go to Maine Medical center and do the same thing.
- Well, as a former Maine Medical center resident, I can say that you do offer the highest quality of education.
- We've been speaking with Dr. Peter Bates, who is Maine Medical Center Senior Vice President of Academic Affairs, Chief Academic Officer and the Academic Dean for the Maine Medical Center Tufts University School of Medicine Medical School program.
- Also referenced: Maine Sea Coast Mission · Tufts University School of Medicine · Maine Medical Center
- Scott Planting and Sharon Daley of the Maine Sea Coast Mission, alongside Dr. Peter Bates and India Stewart of the Maine Medical Center Tufts University School of Medicine program, joined Dr. Lisa Bel

### love-maine-radio/meditation.html

- "If something happens, maybe there's an illness, maybe there's a loss of a loved one or something happens, loss of a job, then they say, I need to find some place that's bigger than my culture's idea of what's important." — Surya-Chandra Das
- And you're not alone in thinking this as a physician because recently I understand there was a mindfulness course offered at the Maine Medical center for physicians over there.
- Dr. Dreher from the Division of Family Medicine and other thought leaders at Maine Medical Center.
- And I wanted to let you listeners realize that this is Taken from the middle of the syllabus for training in mindfulness for medical students and residents that was developed at the University of Rochester and has been rolled out here in southern Maine at Maine Medical center and hopefully soon at Mercy.

### love-maine-radio/multiple-sclerosis-understanding-hope.html

- "At my age, I might feel a little crick here and there, but, you know, I feel a lot stronger than a lot of people my age that can't feel strong." — Paul Leddy
- Okay, well then let's dive into that a little deeper.
- But when you delve in a little deeper, you can elicit more pieces for the puzzle.

### love-maine-radio/music-memory.html

- So if people want to investigate where some of those memory cafes are it's available on the Internet." — Andrea Graichen
- Airing for the first time on Sunday, July 5, 2015, music can unlock memories that we may have otherwise lost.

### love-maine-radio/nat-may.html

- I think two, just two people that just that stood out for me were Emily Stark Menig, who did an installation piece that was really quite space consumptive." — Nat May
- He's also the former director of Space Gallery and has been selected to curate the Portland Museum of Art's Biennial exhibition, which opens next year.
- I've been speaking with Nat May, who is the executive director and co founder of the Hughen Oaks Artist Colony and who has been selected to curate the Portland Museum of Art's Biennial exhibition, which opens next year.

### love-maine-radio/new-beginnings.html

- And if everyone can do what I'm doing now, I believe our community will be better." — Maxwell Chikuta
- The life that I've been embarking on for the past several years is as a physician trained in acupuncture and traditional Chinese medicine, who also practices Qigong.
- I have a medical practice at the Body Architect, and all of my training as a traditional doctor and also as a traditional Chinese medicine practitioner has enabled me to bring a higher level of integrative care to people.
- So he sent me $5,000.
- Because I was just a janitor at Maine Medical Center.
- And all the while you're working at Maine Medical center and you're supporting now by now you have four kids and still a wife and you're still learning and continuing in your 43.
- Then, even at Maine Medical center, up to last year, I was volunteering four hours every week, even though I was working there for 40 hours.

### love-maine-radio/personality-place.html

- Certainly animal welfare work is about giving voice to animals who can't speak for themselves." — Joan Dempsey
- It can be a lifelong process to understand what makes each of us thrive as individuals and how to create personal environments that foster our best selves.

### love-maine-radio/plenty.html

- If they were here in the room, we would open our lunch bag or take them down for a sandwich." — John Woods, Share Our Strength

### love-maine-radio/prioritizing-peace.html

- And we learn about the fallen soldier that we're carrying." — Ted Coffin
- We are the leverage an entrepreneur needs to be successful.

### love-maine-radio/raymond-brunyanszki-camden-harbour-inn.html

- I think it also applies to Oscar and that he needs my creativity." — Raymond Brunyanszki
- Yeah, to me, in general, hospitality needs to be transformative.
- And all to ensure that our guests that are paying, you know, $800 for a room night in Camden will walk away and say, you know, it was expensive, but it was worth it, worth every penny.
- You can go to Mexico, stay at a $800 hotel, and there's not even electricity in that hotel because it's part of that experience of going back to nature.

### love-maine-radio/shane-diamond-speak-about-it.html

- "I remember talking to my dad about early relationships, and he was a straight dude who had straight dude opinions and passed them on to the two of us." — Shane Diamond
- So if I'm at a party and I look a little funny, ways to empower you to step in and say, shane, come with me to get a slice of pizza.

### love-maine-radio/shay-stewart-bouley-black-girl-in-maine-media.html

- "I know that one of the things that was hard for me moving here, I started graduate school when I was here and I went to graduate school in New Hampshire, was just looking at sort of the economic difference in terms of salaries and thinking, why are the salaries so much lower here?" — Shay Stewart-Bouley

### love-maine-radio/summer-chapels.html

- I think it was the town that named it originally Capitol island, which is right off of Southport and connected by a little drawbridge or not a bridge was called Pig Island." — Al Moses
- That now costs probably about maybe 10 or $12 minimum for an adult and $8 for a child.

### love-maine-radio/suzette-mcavoy-executive-director-at-the-cmca.html

- So it's just a tool for me a communication tool." — Suzette McAvoy
- The Ellis Beauregard foundation itself is going to be giving out a $25,000 award annually to a main artist working in any medium.

### love-maine-radio/tales-of-tragedy-triumph.html

- At Black Bear Medical, we empower people to be independent and take on their daily challenges.

### love-maine-radio/the-art-of-ashley-bryan.html

- So never let the child within you die." — Ashley Bryan

### love-maine-radio/the-giver.html

- "If I write a book and a million people read it, it's a million different books, because each one brings their own individual perceptions to it." — Lois Lowry
- We are the leverage an entrepreneur needs to be successful.

### love-maine-radio/tracy-guerrette.html

- But then you have the Seers, the Michaux, and so you have all these different kind of trees within your family." — Tracy Guerrette

### love-maine-radio/trailblazers.html

- But I also missed a lot of things that — as you get older and wiser — you would not do again.
- You wouldn't make those kind of sacrifices again." — Billy Shore

### love-maine-radio/voice.html

- I remember where I was, as you do on 9 11, and I remember realizing that something significant was about to happen to the National Guard." — Major General John W.
- We have a fabulous elections committee made up of six members from here in Portland that for months on end had been studying and interviewing these candidates to really dive into exactly what they stood for, what they wanted to see happen with this new position.

### privacy.html

- The tool accesses one Google account — Dr. Belisle’s own practice account — using Google’s official APIs.

### remembering.html

- Generations of summer worshippers knew him as the steady, welcoming presence who kept the place in good order — a quiet act of devotion across decades.
- Ending child hunger in Maine became his life's work and is his enduring legacy — the school meal programs and statewide partnerships he helped build continue to feed Maine kids every day.
- Quisisana continues under her son Sam and his wife Nathalie, with the artistic and culinary teams Jane assembled — a place still alive with the warmth she built into it.
- During his tenure he built the $32M East Boothbay marine research and education campus, plus a residence facility now named in his honor.
- Since 1984 it has welcomed children with life-threatening illnesses and their families — more than 43,500 family members from forty-eight states and twenty-three countries.
- In his final years he kept painting with extraordinary determination, producing the small portraits documented in the film Jon Imber's Left Hand — a testament to creative life lived all the way through.
- Jon Imber retrospective — Cove Street Arts →
- Our Story — Maine Adaptive →
- He pioneered the use of satellite imagery to track ocean color from space — a method now central to global ocean science — and helped found three oceanographic laboratories over a long career.

### writing/a-legacy-of-healing-the-belisle-familys-journey-in-medicine.html

- Published in the UVM Larner Med Blog, June 6, 2025 — a family legacy piece tracing three generations of Belisle physicians through the University of Vermont College of Medicine.

### writing/a-perfect-cup-of-tea.html

- There are six major classes of tea—black, green, white, oolong, yellow, and Pu-erh—each of which is processed in a distinct way.
- "I don't think the average person realizes that there are hundreds of varieties of tea," says Ray Marcotte, co-owner of Dobrá. "You can see what different tea leaves look like—some are rolled, some are not rolled, some are smoked, and they all look very unique."

### writing/all-saints-by-the-sea.html

- There are places in Maine where road signs are few, and travelers must depend upon the kind instructions of strangers—and a bit of intuition.
- Many use the chapel's attached porch as a place for quiet meditation. "In the wintertime, I'll even go over there—sometimes in January with two feet of snow on the ground—and there's a trail left by somebody," says Moses. "They're sitting down on the front porch with blankets over them and a thermos full of hot coffee."
- Sherrill has been professionally associated with All Saints-by-the-Sea for almost half a century—and personally, even longer.
- here are places in Maine where road signs are few, and travelers must depend upon the kind instructions of strangers—and a bit of intuition.

### writing/ashley-bryan.html

- Bryan still has the scissors she once used. "During the Depression so much was done by hand in the home," says Bryan, who grew up in the Bronx. "For the family—my sisters, brothers, aunts, uncles—presents were always something that I created." Bryan made his first foray into literature while still in kindergarten, with an ABC book. "I have never stopped making books," he says.
- His words become louder, then softer, then louder again—as if he is entertaining an entire crowd of children.
- He has deep gratitude for those who have paved his way. "My teachers from elementary, junior, and high school—all white teachers—encouraged me, gave me material…I have never forgotten that," he says.
- — ASHLEY BRYAN
- Bryan has a love of found objects—especially those rescued from the nearby beach.
- He would go on to illustrate other books, including Moon, For What Do You Wait?, a book based on the poetry of Bengali Nobel Prize-winning author Rabindranath Tagore, in 1967. "I had known of his poems," says Bryan. "They were written to be sung—very simple and beautiful.

### writing/at-home-on-hawk-ridge.html

- We made choices based on ethics." They ran Hawk Ridge as a working farm for more than two decades—with more than 100 sheep at one time.
- — JUNE LACOMBE
- LaCombe's mother, an organic gardener and environmental activist, worked in the research department at Maine Medical Center in Portland.
- "Art has always given heart to environmental issues," says LaCombe, who has spent more than 25 years specializing in New England sculpture. "It really does empower each individual who lives with art and creates art."
- In July, qigong master Ken Ryan led a group of 45 individuals in the traditional Chinese movements that generate life force—or qi—as a kinetic sculpture by George Sherwood called Wind Orchid rotated gently near the back fence.
- On the side of the trail, LaCombe points out two undulating person-sized sculptures called Fiddlehead Chaise and Chaising Waves, carved from tapestry granite by Pownal artist Jordan Smith and large enough to lounge on. "Granite is the bedrock of Maine," says LaCombe. "There is a powerful connection between the material, the artist, and the placement of sculpture.
- Ginn and LaCombe also own a home on Eagle Island in Penobscot Bay—one that they originally designed on a napkin.
- Bill Caron and MaineHealth: Better Care for Maine People through Partnerships

### writing/beauty-and-the-brain.html

- Seeley's educational focus is cognitive science and the philosophy of art and the mind, and he is particularly interested in the neuroscience of art—how our brains engage with what we see. "Artworks are attentional engines," says Seeley. "Artists provide us with abstract elements that naturally capture the attention of viewers." Elements such as light, color, and landscape trigger the brain—and possibly nerve pathways throughout the body—to respond in unique ways depending on our previous experiences and what we bring from our own life to a piece of art. "What we know always influences how we perceive the world," says Seeley. "It is an active process."
- This emerging field is known as "neuroaesthetics." In addition to stimulating the parts of the brain related to vision, hearing, and other senses—and the parts of the brain that help us understand what we are seeing (also called cognition)—it should come as no surprise that pleasurable images, such as symmetrical faces, activate the emotional center of the brain, called the limbic system.
- The shift in style was due to a new technology at the time—tubes of paint—which allowed artists to leave the studio and work en plein air.
- According to Bianco, the deep teal greens and grays show his understanding of the energetic nature of water as the surf crashes against rocks on the shore. "It pulses with ever-changing color and suggests sensations that continue to echo in the mind: sounds of deep, cold water pounding against slippery hard rock—and the damp feel of heavy fog descending upon the surf."
- It is not simply that we feel ourselves emotionally connected to the surfside paintings of George Bellows or the New York City vistas of Childe Hassam—we may also experience an interesting after-effect.
- Not only are artists, and art, coloring our vision, they are also potentially influencing our every sensation, thought, and memory—across disciplines.

### writing/bigelow-laboratory.html

- During his tenure he built the $32M East Boothbay marine research and education campus, plus a residence facility now named in his honor.
- Dr. Graham Shimmield, the current executive director of the Bigelow Laboratory, says, "Our scope is global—our scientists work in the oceans from the polar regions to the tropics.
- Recognizing the need for more space—and better laboratory air quality than the 1960s and 70s-era systems could offer—the lab purchased a 64-acre forested plot in East Boothbay with $2 million in private donations and a $1.46 million grant from the National Oceanographic and Atmospheric Administration.
- Designed by Perkins+Will architects Gary Shaw and Patrick Cunningham, the $33 million dollar lab would become the only research facility in Maine to receive the highest LEED (Leadership in Energy and Environmental Design) rating by the U.S.
- They all seem to have a healthy perspective on the world." To Dr. Henry Bryant Bigelow, perspective—and innovation—was everything.
- Clarice, who returns often to Maine, reflects on what Bigelow has become. "I would say there is a creative tension, because when we started Bigelow we were trying to focus on the sea as a unit—a phrase that came directly from Henry Bigelow—and now the technology has gotten so molecular that things have become extremely specialized." But she acknowledges that "all of science has gone in that direction." Ultimately, she is proud of the contributions Bigelow is making to ocean study. "The questions we ask about the ecosystem are the same, even if the way that we get there is different.

### writing/bill-caron-and-mainehealth-better-care-for-maine-people-through-partnerships.html

- Bill Caron and MaineHealth: Better Care for Maine People through Partnerships
- Bill Caron became the treasurer and vice president of Maine Medical Center in Portland that same year.
- They chose their careers for very specific reasons—99 percent of their decision to practice medicine is about caring for people."
- Shortly after he joined MMC, Caron began participating in meetings with interim MMC president Don McDowell and members of the Maine Medical Center Foundation to determine whether Southern Maine would benefit from a formalized network of health care institutions.
- In Southern Maine, the interest in collaboration came about as a result of something perhaps more important—an idea that would become the vision for MaineHealth and its eventual tagline: "Working together so our communities are the healthiest in America." The not-for-profit MaineHealth system was born in 1997, with McDowell as its first president and Caron as vice president and treasurer.
- Partnership was a critical aspect of the MaineHealth structure from its inception.
- In addition to physicians and hospital administrators, the MaineHealth board of trustees would come to include individuals like Sara Burns, CEO at Central Maine Power, and Sandy Matheson, executive director of the Maine State Retirement System.
- Through the years, MaineHealth has maintained a shared governance system of leadership, in which local institutions have their own boards, and are represented at the MaineHealth level as well.
- Caron became the CEO of MaineHealth in October 2000, and much has changed under his watch.
- MaineHealth is now the largest private employer in the state, with more than 16,000 employees.
- With a network of nine hospitals, and related healthcare entities such as NorDx Laboratories, its combined revenues are nearly $2 billion a year.
- In the spring of 2014, I meet with Caron to discuss the current state of MaineHealth and the healthcare system at large.
- MaineHealth is located in an outwardly unassuming edifice on Free Street in Portland.
- The former headquarters of Blue Cross/Blue Shield, the MaineHealth building was completely renovated in 2010, with the assistance of architect Patrick Costin.
- As a former medical advisor for the MaineHealth system, I recall the warren of offices spread out over several floors in multiple buildings on Congress Street (and elsewhere).
- It also reflects the transformation that MaineHealth has undergone since 1997: something new and unexpected has emerged from more traditional beginnings.
- MaineHealth has been criticized for its cost-saving measures, including layoffs, the transition of the St.
- — BILL CARON
- MaineHealth has invested more than $200 million in the Epic EMR—much more than originally budgeted.
- MaineHealth has now completely revised the timeline and "re-forecast the cost," so that every hospital in the system will be online by 2017.
- According to Caron, health care providers recognize the importance of an EMR that works throughout the MaineHealth system. "Providers tell me that an integrated platform is the future, and it offers the best care—it's torture getting through it, but once we get through it, it will be worth it."
- MaineHealth has also invested heavily in a concept known as the "patient-centered medical home," or PCMH.
- MaineHealth will remake all of its practices into the PCMH model, at a cost of $15 million over five years.
- It is estimated that more than 80 percent of our state's physicians are now employed by hospitals and health care systems like MaineHealth, Eastern Maine Healthcare, and Central Maine Healthcare—all of which have aligned themselves with the PCMH model.
- Although I still interact with patients as individuals—using my stethoscope to listen to hearts, one at a time—I know that I am a better doctor by virtue of working collaboratively in a more efficient way.
- MaineHealth is already finding success, and being recognized for its efforts.
- Using their own annual Health Index report and measurements done by others (such as the County Health Rankings), MaineHealth has seen an increase in childhood immunization rates, and a decline in deaths due to heart disease.
- MaineHealth vice president of community health, Deb Deatrick, comments, "There's still work to do, but together with our community partners, we're primed to take it on."
- Deatrick has a lot of respect for the work that Caron has done for MaineHealth. "Bill is definitely a numbers guy.
- For each of us, it is the relationships between people that are of paramount importance—and there is one relationship in particular that continues to be relevant to people's wellness.
- Says Caron, "I get caught up as a leader about organizational relationships—about how hospitals should relate to one another, how administrators should relate to doctors—but I believe when you break it down, the most common element of the healthcare system is the physician-patient relationship.

### writing/boothbay-wiscasset-damariscotta.html

- Local philanthropist and businessman Paul Coulombe has spent $50 million to upgrade the club and his attention to every detail is evident throughout the clubhouse.

### writing/building-balance.html

- The strain of John's death on the family was more than their father could bear and he soon returned to his native Canada—alone. "My family broke apart early," says Godbout. "I had younger siblings, and I took them under my wing.
- He suffered the rare complication of encephalitis—an acute inflammation of the brain.

### writing/camp-sunshine.html

- Next to the painting, three doors vary in size—one small, one large, and one in-between—welcoming children of all ages and their families to camp.
- They wanted to create something similar in their adopted home state—and include the families of the children as well.
- The activity center features an indoor pool, a cafeteria with a performance stage, and rooms that cater to the diverse children who attend—from toy-toting toddlers to foosball-playing teens.
- Health issues are handled by on-site physicians—many of whom have been part of the camp for decades.
- Camp Sunshine is a bright spot of hope on the New England landscape—one that will no doubt remain illuminated for decades to come. "It's a double-edged sword," says Gould. "It is sad that there are so many sick kids, and wonderful to see the transformation between when they come in and when they leave."

### writing/clams-and-community.html

- There have been 57 mills and several factories—producing everything from grain and lumber to shoes and bricks—along the banks of the Royal.
- My parents had five children under the age of six—including a newborn—and despite our pleas, my siblings and I got no closer to the downtown hubbub than listening to the commotion from our front yard.
- My son, Campbell, once drove Maine TV celebrity Bill Green in a donated convertible—through a sudden downpour.
- “I thank my parents for having the prescience to move to Yarmouth — to the magical place of the Ferris wheel.
- My daughters, Abby and Sophie—the youngest of whom will enter her final year of high school in the fall—marvel over the perms my friends and I had in the late 1980s.
- I thank my parents for having the prescience to move to Yarmouth—to the magical place of the Ferris wheel.

### writing/deep-blue.html

- To investigate and communicate the positive impact of water and nature upon the body, mind, and soul—and to further the notion that protecting our waters is imperative to the future of all living creatures.
- — DR.
- It is integral to our being. "You didn't come into this world," says philosopher Alan Watts, "You came out of it, like a wave from the ocean." When we are born, 78 percent of our body is water—our brain is 80 percent. "The human body as a whole is almost the same density as water, which allows us to float," says Nichols. "In its mineral composition, the water in our cells is comparable to that found in the sea." As humans, we are drawn to the substance from which we emerged, and of which we are comprised.
- Environmentalists were investigating the Great Pacific Garbage Patch—a large pile of floating trash that threatens marine life.
- Adopted as an infant, Nichols had maintained strong ties with his family of origin, and observed that all of his siblings were strongly drawn to water, "creatively, artistically, and physically—on it and under it." A lifelong surfer and scuba diver, he was raised by loving adoptive parents who were "more comfortable on the golf course." In contrast, Nichols says, "The most time I've ever spent on a golf course was in a water hazard diving for balls."
- Nichols eventually convinced his adoptive mom, who had been intensely afraid of the water, to experience the joy he knew could be found there. "It took a lot of work for us to get her in the ocean," he says. "When she did, she relaxed in a way I've never seen—floating on her back with my daughters and me by her side." Realizing what she had been missing, she took up water aerobics near her home in Arizona. "She does it three times a week and loves it," says Nichols. "I feel lucky to have had that initial experience with her."
- I don't live in pain—I say that openly and honestly.
- Nichols will continue to champion the plight of the sea turtle—and of all creatures whose physical and emotional survival depends upon water.

### writing/do-as-i-say-and-as-i-do.html

- She believes that it is worthwhile to experience a diversity of weather—it keeps her challenged. "Although the winters in Maine make it more difficult to run, I wouldn't change it for the world." Piers grew up in Westbrook and received an undergraduate degree from Saint Joseph's College in Standish, where she now serves as the medical director for the student health center.
- It is worthwhile to experience a diversity of weather — it keeps her challenged.”
- "What inspires me to stay healthy is the way my body feels during and after exercise," says Piers, who has consistently run 80 to 120 miles per week training for marathons and other races for more than a decade. "I typically exercise as soon as I step foot out of bed in the morning—as early as 4 a.m.," says Piers. "The endorphins produced from physical activity make me feel awake and alert."
- The rest of the year, she can often be found training on a nearby golf course. "They are very nice about letting me run on the course—if I get out early enough."
- It also makes me more effective in my role as a husband and father." Marden practices at Topsham Family Medicine, which is affiliated with Central Maine Medical Center in Lewiston.
- Marden, who teaches young doctors as an adjunct faculty member for the family medicine residency program at Central Maine Medical Center, has always eaten a plant-based diet. "I talk a lot about this with patients," says Marden. "Many people can't imagine going vegetarian but can increase fruits and vegetables and decrease processed foods and simple sugars.
- Ed Tumavicus | Faculty Physician at the Maine Medical Center Family Medicine Residency Program
- In 2003 his first wife, 38-year-old Amy Hewitt, died unexpectedly of a previously undetected heart problem—less than 18 hours after completing the Maine Marathon in Portland.
- Last winter the group trained for the Maine Coast Marathon, which begins in Biddeford. "Our best training run was down in Kennebunkport, running 20 miles at 5 degrees with a killer headwind," says Tumavicus. "It made us feel so badass to be out in that kind of weather—my beard was covered in ice.
- Croix River, or fat biking—his new favorite activity. "Riding a fat bike is like riding a light tank," says Trubey. "Snow, dirt, mud, even swampy regions can't hold you back.
- Trubey wants to run all of Maine's marathons—he ran his most recent one in Millinocket. "There's no creature quite as well designed for distance running as we are," says Trubey. "On foot you get such a different experience traveling the road than you would in a car." His five- and three-year-old daughters, Daphne and Mabel, joined him last Fourth of July in the L.L.Bean 1-Mile Family Fun Run/Walk in Freeport. "Many members of my family, like me, found running later in life," says Trubey. "It has been fun to run with my wife, brother, sister, and two brothers-in-law as they have accomplished their marathon goals."
- Trubey tries to help his patients identify their barriers to exercise—from time limitations to difficulty with self-motivation—so that they may reach their own goals. "Living your healthiest life will help get you closer to living your happiest life," he says.
- Megan Staton Tumavicus | Family Physician at Intermed
- She moved to Portland 15 years ago to become a resident in family medicine at Maine Medical Center.
- Staton Tumavicus says she is inspired by—and wants to remain a role model to—her daughters, Lucy and Grace, who are members of the Deering High School cross-country team. "I stopped running with a watch a long time ago, so that I was less focused on my pace and more able to enjoy it," says Staton Tumavicus. "I've learned to cross-train more to help avoid injuries," she adds.

### writing/elizabeth-drucker.html

- The dogs—enormous Leonbergers named Blackstrap and Trapper Jack—look like crosses between German shepherds and oversized teddy bears.
- — ELIZABETH DRUCKER
- Her mother, Nancy Drucker, wanted to go to college, but her family suggested that she become a secretary instead. "She loved to learn," says Drucker. "She was smart, driven, organized, and strong—and didn't mind being the odd person out." Nancy, who had two daughters older than Elizabeth, eventually became a vice president at the stock brokerage firm Paine Webber.
- She was known for occasionally bringing her infant daughter with her to the office. "I would be sleeping in a car seat under her desk while she worked—and no one would dare to say anything," says Drucker. "She taught me about empowerment and about reaching for goals."
- With the Ballet School, Drucker sought to create a safe space, where it is possible to explore the love of dance. "In this generation there are so many superficial ways of looking at the body through pictures and selfies—especially with our preteens and our teens," says Drucker. "Finding a way to appreciate how their bodies perform—looking at their bodies not just by their appearances, but as enabling them to reach goals, is really helpful."
- Drucker's studio waiting room is adorned with dramatic photos of past shows (including original ballets that Drucker choreographed and staged, like Blackberry Winter—A Fawn's First Year and A Midsummer Night's Dream) and intricately drawn show posters, created by Drucker's sister, Susan.
- Five days a week, she returns to her small studio in the woods—the one that is carefully guarded by her Leonbergers—and teaches dance beneath a framed tutu that her own mother wore in pre-ballet, almost a century ago.

### writing/enjoying-the-royal.html

- For Stearns, who is originally from Old Town, the water was an early source of inspiration. "I grew up outside in Maine—hiking, paddling, spending the whole summer on lakes," says Stearns, who served as the deputy director of the Maine Bureau of Parks and Lands from 2007 to 2011. "Giving the public access to the river, giving the public access to the coast, and giving the public trails to hike on is partly driven by my memories of childhood."
- "So many people with so much generosity want us to succeed," says Stearns. "When a parcel of land becomes available—sometimes it's donated, sometimes we have to raise money for it—but if we're going after the right project, there are any number of people in our communities who want to help us.
- Warren explains that their volunteers run the gamut—from retired executives to students who are performing community service hours for nearby high schools. "The most engaged volunteers are the ones that are passionate about the project that they are working on," says Warren.
- Each week, Warren hosts the Royal River Conservation Trust's Rain or Shine Club, which introduces community members to Royal River Conservation Trust trails. "There's a whole variety of different ways that these properties could be used, whether it's for mountain biking or trail-less hiking," says Warren. "For us to bring groups of people—including, in many cases, toddlers—on these weekly outings, it helps to reinforce the importance of being in the wild, even if it's not in the far reaches."
- Turns out there are eels in the river and there are some fish and so forth—but it just didn't seem alive."

### writing/eric-hopkins.html

- “Flying changes the way we look at the earth and gives us a sense of migration—the lives of the birds and the fish.”
- Driving across the farmland that constitutes North Haven, Hopkins provides an ongoing narration of the island’s history—a history interwoven with his own and that of his family.
- “They rotated.” We stop at the North Haven Oyster Company leaving $20 in a can on top of the fridge after helping ourselves to a mesh bag of bivalves whose shells look like ancient stones.
- — HOPKINS.
- His art is similarly circuitous—and he is incredibly prolific.
- Although he says that he is known as “the guy who paints pointy pines,” Hopkins also creates dimensional wood cutouts and experiments with pyrographs—pieces that begin with the burnt lines of hot glass cast upon birch panels.
- You know, the whole atmosphere—land, water, sky.
- “My goal for the last 42 years is to have the base camp here on North Haven, and on the mainland in Rockland, and also out on the West Coast somewhere—around Pacific Northwest in particular—so I can be closer to big, wide-open spaces,” says Hopkins.
- Hopkins has spent much of the past several decades focusing on a different sort of creativity—the creativity of caring for home and family.
- “When I am out and about in America, I appreciate North Haven—and Maine—more.” Hopkins eventually reopened his Rockland gallery in a new space, near the Journey’s End Marina, and began showing his work through the Portland Art Gallery and Art Collector Maine.
- In addition to the oysters—which he shucks without a glove and lines up on the weathered picnic table for us to retrieve—he has lobsters steaming in a pot on top of a camp stove.

### writing/fit-tech.html

- Popular "wearable technology" from companies like Fitbit, Apple, Jawbone, Garmin, Polar, Misfit and others—as well as "apps" like Strava and MapMyFitness on the smartphones that we carry—can help Mainers of all ages stay active and reach their fitness goals.
- By 2020, IHS estimates that we will spend $11.2 billion on this technology—nearly double what we spent in 2017.
- Researchers have also gained a wealth of information about our habits through the "personally generated health data"—like steps taken, stairs climbed, and hours slept—captured by this technology.
- She has been an athlete her entire life—she ran middle-distance marathons and 10Ks in college when running was not yet a popular pastime for women—and has adjusted her workouts over the years. "As you get older, you can't just rely on your youth to carry you through, and you can't take your body for granted," says Houck, who was previously a freelance photographer and is now a fine art painter.
- Strava provides Houck with a lot of information—including speed, time, route elevation, and miles ridden. "The feedback tells you that you are getting better, stronger, and faster," she notes.
- Keeping her body healthy—and using the training plans she develops using technology—has allowed Houck to tackle some challenging terrain.

### writing/from-doctor-to-patient.html

- Although my children were growing up—21, 18, and 13—they still relied upon me for stability and care.
- It seems ironic that cell growth can be so joyfully productive—as in the case of an infant, gestating within a womb—and so destructive.
- I had unwittingly and unwillingly joined "cancer nation"—a fellowship whose price of entry is the life-threatening proliferation of abnormal cells within normal tissue.
- The possibilities are myriad—and only a few of these have been concretely identified.
- Thus it was that my first mammogram led to my cancer diagnosis—a diagnosis that my medical training had not prepared me to receive.
- Other options, which might have spared my breasts, would have necessitated returning for either a mammogram or an MRI every six months—indefinitely.
- The week after surgery, I recommenced my writing tasks—journaling and completing assignments for Maine magazine.
- The oncology office informed me that my genetic testing had come up clean—none of my four sisters or two daughters would be more at risk for breast cancer than the average person.
- I was able to return to working—and running—within weeks.
- They are placeholders that remind me to nourish the growth of things—and people—that I love.

### writing/frozen-face-off.html

- All types of winter weather—wind, precipitation, and extremes of both warmth and cold—can impact the MPHC.
- Despite this, the patchwork landscape of temporary rinks—each one 70 by 140 feet, bounded by a packed snow perimeter—is alive with skaters who have begun round-robin play.
- More competitive players—those who may have played hockey in prep or high school or college—choose between the Open A or B divisions.
- Polar Bear dippers sport a wide variety of festive outerwear—from chicken costumes to Hawaiian shirts—most of which is removed before they jump, in groups of two, into a hole that has been drilled through the ice.

### writing/full-plates-full-potential.html

- Woods, 49, is working to solve that problem—and he's asking his friends to help.
- He realized that hunger was a universal concern—and one that he wanted to address in the United States.
- Woods felt that his two decades of experience in food service and in the corporate world—much of it with the Sheraton Corporation and Ritz-Carlton—could be put to good use.
- "Growing up, we were taught to eat the entire potato—skin and all," says Paul Clifford of his childhood in Lewiston.
- Why are children in such a wealthy town—or in any town—food-insecure?
- Woods, 49, is working to solve that problem—and he’s asking his friends to help.

### writing/global-villages-51.html

- Bill Caron and MaineHealth: Better Care for Maine People through Partnerships

### writing/green-grass-blue-waters.html

- A longtime birder and environmentalist, Woodin has spent two decades creating outdoor space that benefits all who use it—from humans to hummingbirds—in the healthiest way possible.
- The school recruited him to play football and baseball, awarding him a scholarship—a boon for his blue-collar family.
- Over time he noted an increasing absence of bugs—and bats—on his property. "We had eight brown bats that had been historically in the yard, and all of a sudden I noticed there are no brown bats," says Woodin, who is also a member of the Maine Audubon Society. "Probably two weeks later, a nesting box of adult tree swallows abandoned the nest and left the young behind because there were no insects."
- — EDDIE WOODIN

### writing/growing-community.html

- Whenever possible they use ingredients farmed, foraged, or fished by local purveyors—who are, more often than not, their friends and neighbors.
- — DANIELLE JOHNSON WALKER
- Best friends with Walkers Maine bar manager Ben Foster, Zacharias has become an important supplier for the restaurant.
- Peppers are a favorite—he grows up to 6,000 of these plants each year. "They take forever, but I really love it when the peppers come in," says Zacharias.
- Years later I realized I had been stepping on ramps." Edible plants such as ramps, fiddleheads, and stinging nettles—and edible fungi such as morels, porcini, and chanterelles—each has its own harvest season and preferred habitat.
- Carroll's company, Nonesuch Oysters, now sells 10,000 to 15,000 oysters a week to high-end restaurants throughout the Northeast and as far south as Balthazar in New York City. "Every oyster is unique," says Carroll. "They are not manufactured like Oreos—though they do have a surprise inside." Although her oysters are all from the species Crassostrea virginica, which is native to the U.S. eastern seaboard, Carroll notes that the hardy, emerald-green-shelled Nonesuch oysters and the more delicate Abigail Pearls are subtly different.

### writing/health-care-practitioners-are-human-too-why-dont-we-act-like-it.html

- With this bond, our patients are more likely to listen to our insights, and agree to a course of treatment — or a behavior change — that may ultimately be beneficial.
- I attended the birth of a baby who shared the same gestational age as my own unborn baby — except that this little girl's heart had long ago stopped beating.
- Through the years, I've remained aware that my white coat is an ineffectual coat of armor against the inevitabilities of the human condition, and that I'm not immune to feeling my patients' pain — if only as a bystander.

### writing/hospitality-for-all-creatures-great-and-small.html

- Meanwhile, other members of our ecosystem—both seen and unseen—benefit unknowingly from the inn's environmental efforts.
- “Other members of our ecosystem — both seen and unseen — benefit unknowingly from the inn's environmental efforts.”
- Cape Elizabeth's Inn by the Sea provides respite for myriad critters: from foster dogs to monarch butterflies and New England cottontails.
- A self-described luxury resort, the inn offers a high level of hospitality to its two-legged patrons, with 61 rooms and suites—including several large beachfront suites with fully equipped kitchens—while being mindful of its impact on all creatures, great and small.
- Otis, a 10-year-old "puggle mix," is on loan from the Animal Refuge League in Westbrook. "We love, feed, and house these foster dogs, and then guests fall in love over the weekend and adopt them and take them home," says Kew.
- In 2006, the New England cottontail rabbit was a candidate for the U.S. endangered species list. "The New England cottontail is food for everything—owls, hawks, coyotes, foxes, you name it," says Derrick Daly, the inn's head gardener.
- "They love to eat clover and grass underneath the shelter of a shrub," says Daly. "This whole area—this briar thicket area—was disappearing from our environment due to the fact that our forests had matured to a certain point, and the lawn went right up to the forest." During the inn's renovation, Daly and his team removed invasive plants like honeysuckle, multiflora rose, bittersweet, and Japanese knotweed, and replaced them with thatch, strawberries, blueberries, and bayberries to create a six-acre "rabitat."
- Monarch migration occurs over four generations—requiring stops in places like Texas, North Carolina, New Jersey, and Maine. "When they land in Cape Elizabeth, we welcome them as we would a hotel guest," says Daly. "They find plants that provide them with nectar and pollen, we provide milkweed to lay their eggs on, and they find an environment free from the overuse of pesticides, so they can feel safe, comfortable, and happy."
- By paying attention to the "people, planet, profit" triple bottom line, the inn has become an attractive waystation for those who journey—whether they are fourth-generation monarchs, four-legged friends, or families of the human variety.
- Bill Caron and MaineHealth: Better Care for Maine People through Partnerships

### writing/island-harvest.html

- Like fraternal twins, these landmasses, which were once called the Fox Islands, are as different as they are alike—the former known for its forest-ringed fields, the latter for its granite quarries.
- A yeasty pizza aroma escapes from the open kitchen, tantalizing those who stop in for a North Haven Brewing Company beer or shop the market for produce and dairy goods—much of which comes from Turner Farm.
- A chalkboard on the restaurant's wall describes the "Island Harvest"—microgreens, garlic, edible flowers, fromage blanc, and lobsters—that will form the basis for the evening's menu.
- Chellie is having lunch with us—tomato and mozzarella sandwiches on homemade bread, from Calderwood Hall—but first excuses herself to take a phone call from the secretary of the U.S.
- Her Scandinavian grandparents had been farmers, and Chellie would go on to study with organic farming expert Eliot Coleman—himself a member of the back-to-the-land movement—at College of the Atlantic in Bar Harbor.
- By the time we finish our final dish—Maine peach and blueberry crisp with maple-pepita crumble—the moon is high above us, softly lighting the historic fields that sustain this Maine island.

### writing/joan-benoit-samuelson.html

- "Maine is a beautiful place," says Benoit Samuelson. "It's where I have my roots and it's where I choose to live my life, so anything I can do to promote personal and environmental health—in any aspect, throughout our state—is something that I'm happy to do."
- She initially confined her training to the roads of Fort Williams—back when vehicular traffic wasn't allowed—where fewer people would see her. "I would walk from our home to the fort, run to my heart's content, and then walk home," says Benoit Samuelson.
- The race has thus far raised a total of $600,000 for its designated charities.

### writing/jon-imber-creating-art-with-als.html

- ALS is a progressive disease of the nervous system that causes problems with muscle control and function—including the muscles responsible for talking and, ultimately, breathing.
- One of these Americans had been my obstetrics and gynecology preceptor at Maine Medical Center, Dr. Bruce Churchill.
- Diagnosed with ALS in 2007, 57-year-old Bruce Churchill died in 2012—not long after I met Jon Imber and Jill Hoy for the first time.
- This is one of his greatest frustrations—and represents the evolution of one of his greatest fears. "I have no interest in silence," he says.
- — JON IMBER

### writing/kitchen-table-wellness.html

- Chop it up for use in sauces or salad dressings, or eat it raw if your sensibilities—and the sensibilities of those around you—allow.
- Native to the warmer parts of Asia, ginger is now cultivated in South America and Africa—and in Maine greenhouses (although the ginger pictured here is from out of state).
- Use care if you have diabetes—honey is a natural sugar.
- This cold-loving fungus grows on trees—it is particularly attracted to birches—where it absorbs nutrients from the trunks.
- Made from the fermented juice of apples, apple cider vinegar is popularly thought to have many healing properties—an idea dating back thousands of years.
- The typical diet does not contain as much bitter food—examples would be leafy greens like dandelion, cacao, and bitter melon—as it once did.
- Tea can be enjoyed every day—just be aware that it does contain caffeine, which may be an issue for those who are sensitive to this substance.

### writing/maine-adaptive-sports-and-recreation.html

- It is easy to take our bodies' abilities for granted—until we realize that other people face limitations that make these experiences less accessible.
- They changed the name to Maine Adaptive Sports and Recreation in 2012, reflecting the fact that it now offers activities across the state and throughout the seasons—from summer canoeing at Range Pond in Poland to autumn rock climbing at Salt Pump Climbing Co. in Scarborough.
- The program now features five different winter sports—alpine skiing, alpine racing, Nordic skiing, snowboarding, and snowshoeing—at seven winter locations, from Sugarloaf in Carrabassett Valley to Pineland Farms in New Gloucester.
- “To see these athletes move around on the mountain so freely when in their daily lives it's a struggle to get around — some of them move probably better than 80 percent of the ski population that's out there today.
- — STEVENS
- The device can cost between $5,000 and $6,000, but Maine Adaptive provides all necessary equipment for participants. "By providing that free of charge and providing the instruction free of charge, we eliminate a barrier to access," says Schneider. "For families who have additional costs, because they have children with disabilities, or for folks on a fixed income, that's made a big difference." At Sunday River, the mountain provides lift tickets for participants and volunteers, while North East Mobile Health Services donates a bus that picks people up at the Iris Network's housing center in Portland every week during ski season.
- The Maine Adaptive Ski-A-Thon held at Sunday River raises a significant portion of the organization's yearly operating budget, which is about $750,000.
- Last March's event raised $345,000. "It's pretty exciting for me as an ex-racer…to watch these athletes come through the program and know that the dollars that we've raised and the opportunities we've afforded them allow them to get out there and get these same opportunities that regular able-bodied athletes get every day," says Stevens.
- Stevens sees evidence of the importance of this every time he hits the Sunday River slopes. "To see these athletes move around on the mountain so freely when in their daily lives it's a struggle to get around—some of them move probably better than 80 percent of the ski population that's out there today," says Stevens. "It's phenomenal to watch."

### writing/md-mph-mba-and-phd-how-my-degrees-have-informed-my-practice.html

- For another, I had the opportunity to interview my colleagues for their thoughts on "leading through change in a health care delivery organization" — a study that ended up becoming part of my dissertation.
- There is no "one size fits all." Our aim should be "one size fits many," as we seek to be inclusive of all — patients, practitioners, and staff alike.
- Maintaining a beginner's mindset means acknowledging that I don't — and will never — know everything.
- Bill Caron and MaineHealth: Better Care for Maine People through Partnerships

### writing/medicine-at-the-museum.html

- When American artist Winslow Homer finished Wild Geese in Flight in 1897, he could not have known that his oil painting (now located at the Portland Museum of Art—just 12 miles away from his former studio on Prouts Neck) would become a topic of conversation for future physicians.
- For the past two years, students from the Tufts University School of Medicine Maine Track Program and health care providers from Maine Medical Center in Portland have been learning about observation, collaboration, and thinking skills through examination of pieces like Homer's painting of wild geese, using an approach called Visual Thinking Strategies.
- — JENNIFER DEPRIZIO
- DePrizio has offered this experience to several Portland-based health care groups, including surgical residents and heart catheterization laboratory staff at Maine Medical Center. "When I begin the conversation I say, 'Everything is possible,'" says DePrizio. "'Bring in anything you want to add.'"
- But perhaps there are other possibilities—the first owner of the piece told the Portland Museum of Art that the title was At the Foot of the Lighthouse.
- DePrizio has worked with Dr. Stephen Hayes, an internal medicine physician at Maine Medical Partners in Westbrook, and Dr. Jo Linder, the director of student affairs in Maine Medical Center's Department of Medical Education, to introduce these concepts to second-year students in the Maine Track Program.
- The collaboration between Tufts University School of Medicine in Boston and Maine Medical Center gives admission preference to qualified Maine residents and individuals interested in rural health care with the hope that they will return to their home state to practice medicine.
- Hayes also likes the collaborative nature of looking at art together. "As a group you might have more ability to think about something differently," says Hayes. "People with different talents, or different ability levels, can actually cooperate or create something in that kind of an encounter." Hayes points out that most patients—especially those who have complex problems—will be interviewed by multiple providers, including front-office staff, medical assistants, nurses, primary care providers, and consultants. "We're asking different observers to look at the same information, get different angles on the information, and to use that to interpret," says Hayes.
- Bill Caron and MaineHealth: Better Care for Maine People through Partnerships

### writing/no-man-is-an-island-the-sunbeam-v-and-the-maine-seacoast-mission.html

- There were no schools or health facilities—no services at all."
- Their goal was to provide assistance in whatever areas were lacking—from spiritual support to educational opportunities and healthcare.
- After the Hope, six more boats—five of them called Sunbeam—have served in a similar capacity. "We have covered basically the same footprint from downeast Maine to the midcoast for 110 years," says Planting. "Doing basically the same thing, obviously modernized with telemedicine and state-of-the-art technology, but with the same very close connection to people, families, and communities."
- It was often hard and lonely—as life is everywhere, but islands offer fewer options for people." "The Sunbeam continues to be important because isolation and other difficulties that come with living on an island still exist," says Shaw. "The programs that the Sunbeam offers make a huge difference."
- Herself a vegetarian, Jillian prepares food to meet every taste—supplementing the boat's provisions with her own garden vegetables.
- Daley was raised in rural Missouri. "Growing up on a farm in the area that I did was very similar to island living," says Daley. "With farmers and fisherman, one's working on the land and one's working on the water, but the lifestyle is really similar." Daley has done almost every type of nursing—from pediatrics at Boston Children's Hospital to home health and hospice nursing in rural Maine.
- Home visits play a critical role in staying connected with members of island communities—especially those where the population drops dramatically in winter months.
- "The hospitality; the floating coffee shop—it's so hard to convey the importance of that to the health of the islands," says Johnson. "It's the small things that don't get recognized that make all the difference," says King, a graduate of Mount Desert Island High School and the Maine Maritime Academy whose family has had ties to Southwest Harbor since the 1800s.
- Bill Caron and MaineHealth: Better Care for Maine People through Partnerships

### writing/ogunquit.html

- We enjoy our last Ogunquit sunrise from our deck— we’ll miss this view.

### writing/olympian-julia-clukeys-camp-for-girls.html

- — JULIA CLUKEY
- Involved with summer camps for 13 years—first as a YMCA camper, then a counselor-in-training—Corrigan transitioned to the camp counselor role in high school. "I was always the kid who had friends from other places," says Corrigan. "When we played soccer in middle school, I knew other people from different towns, and my teammates were impressed."

### writing/open-slopes.html

- The sparkling lights of night skiing; the frigid temperatures that burned our gloved fingers; the echoing din of the base lodge—I carry these sensations with me to this day.
- The ski/skate program, which also includes snowboarding, now reaches about 400 children—grades kindergarten through eighth from elementary schools in Kingfield, Stratton, Strong, and Phillips—each year.
- — BUTLER
- The Sugarloaf Regional Ski Educational Foundation provides most of the funding for the Sugarloaf ski/skate program, which creates a minimal cost for each child. "It's about $5 a session per kid for lifts, lessons, rental equipment, hot chocolate, and a cookie," says Miles.
- They can also use that money to help defray the $5 cost to some of those kids.
- The Sugarloaf Ski Club gives out more than $30,000 a year in scholarship money for these programs. "The Sugarloaf community is a very giving and caring community," says Miles. "The Sugarloaf experience has got more than just skiing.

### writing/quisisana-summer.html

- About half of the 80 people who work at the resort—whether they are serving food, lifeguarding at one of two sandy beaches, or raking leaves from the gravel paths—also perform here.
- A former preschool teacher, Orans starts each season by reading to the staff—most between the ages of 18 and 30—the children's book When You Give a Moose a Muffin.
- It took a lot for Orans to keep things running—from staffing to maintaining the property to interacting with guests. "There were many years when Jane and I cleaned cabins together," says Taylor, "and she always insisted on doing the bathrooms.
- Located on the lake, the music hall was once the dining room for the Sunset Inn—the original sign from the inn still hangs outside the door.

### writing/race-day.html

- My running buddy—publisher Kevin Thomas—and I have positioned ourselves midway back in the group of almost 2,000.
- Corry and his wife began running as a couple just before they were married in 2000—training for a half marathon in Stowe, Vermont.
- Twenty years later, Forsley not only sponsors road races like Beach to Beacon, the Trail to Ale 10K, and the Shipyard Old Port Half Marathon—he also runs in them. "In high school, I was never excited about running," says Forsley. "I tried to avoid running.
- For me, it just releases all of that tension that builds up." A graduate of Cheverus High School in Portland, Forsley appreciates the opportunity to run the streets where he has lived. "If you run in the morning before the cars get here—before the people get here—it's really a quiet city," says Forsley. "You can run up Congress Street and have an experience that's really unique.
- Like Corry, Forsley encourages his colleagues at the brewery to run as well. "Anybody that wants to run in any of the races we sponsor, we'll give them a free entry," says Forsley, who says that as many as a dozen people will race. "The half-marathon was brutal on a few last year," jokes Forsley. "We lost one driver—he quit after that."
- Each of us will retreat back inside that solitary place that every runner inhabits at one time or another—until the next race, when we'll lace up our sneakers and join several hundred friendly strangers who share our passion for hitting the Maine roads on foot.

### writing/redefining-ideal.html

- From fashion shows to print ads and live presentations, celebrating the human form—whatever shape that form may take—is gaining momentum in Maine. "Every Body is a Work of Art: a Fashion Show," a co-creation of Aristelle Lingerie stores and Maine Media Collective, was billed as "a fashion show that celebrates the human form." Aristelle provided pretty underthings specific to each model's body type, from petite to statuesque, featuring brands such as Triumph, Mimi Holliday, and Le Mystere.
- Andrea King, owner of Aristelle stores in Burlington, Vermont, and Portland, has been featuring a broad range of women in her stores' print ad campaigns since 2013. "Most retail stores just use their very attractive 20-year-old models," says King. "I do that sometimes, but I really want to break out of that whole stereotype and use different women—older women, career women, pregnant women.

### writing/road-to-m-d-long-and-winding.html

- Lisa's earliest known published essay — a 1995 Portland Press Herald guest column, written as a fourth-year medical student, on her father's inspiration and her own road to the…
- We also practiced physical exam skills — on each other.
- I did these rotations at the Maine Medical Center, where not only did I see great medicine being practiced, but I cared for my friends, neighbors and relatives.
- Transcribed 2026-06-02 from the print clipping; the printed byline reads "University of Vermont at Montpelier" — UVM College of Medicine is in Burlington.]
- Lisa's earliest known published essay — a 1995 Portland Press Herald guest column, written as a fourth-year medical student, on her father's inspiration and her own road to the M.D.

### writing/room-to-write.html

- A row of faded broccoli stalks—minus the discarded floret that Beatrice the terrier is now chewing—is lined up nearby.

### writing/royal-river-natural-foods.html

- There she realized the importance of being a resource for customers—rather than simply operating a retail establishment. "You can have some pretty intimate conversations with people," says Wilcoxson. "We get a lot of folks in asking about herbs and supplements." The shelves at Royal River Natural Foods contain everything from organic elderberry syrup made by Maine Medicinals in Dresden to Chaga Mountain mushroom tincture, harvested and formulated in western Maine.
- Becky Foster, the supplement manager for Royal River Natural Foods, regularly takes courses at Avena Botanicals in Rockport from master herbalist and Avena founder Deb Soule.
- Six years ago, they bought a home adjacent to their farmland; two years ago they welcomed a daughter, Alice, to their family. "Organizing the farm is like trying to figure out the process of making circles overlap," says Drummond. "You have the big circle of production—of getting things to grow sufficiently well so that you have quality produce over a long period of time.

### writing/saint-josephs-college.html

- — MICHIAL RUSSELL
- By their junior year, they are each eligible for a $2,000 stipend, which is used for learning experiences such as internships, study abroad, and research.
- "Agriculture is so intensely dependent on foreign inputs," says Russell. "Fertilizers, pesticides, herbicides, feed, seeds—these things most farms have to ship in, so there's a carbon footprint.
- The principles of permaculture, and the importance of the regional ecosystem, have made their way into a larger discussion about the future of Saint Joseph's. "The challenges in education are the same everywhere," says Dlugos. "But the solutions are local." Dlugos believes that utilizing what the college already has access to—474 acres of farms and forest, 2,100 feet of Sebago Lake shorefront, and a strong student and alumni base with high-level educational programs—is the key to its future.

### writing/scott-horty.html

- — SCOTT HORTY
- Like the bees, we would do well to remember that we are part of a larger whole, and that we are hitched to everything else in the universe. "If you do good, and somebody else does good," suggests Horty, "then it becomes cumulative good." It's all about pollination—whether of ideas or blueberry plants—and a fascinating process it is.

### writing/share-the-inspiration-ciee.html

- It was part of a post-World War II attempt to foster harmonious relationships between countries.
- It was estimated by the World Bank to cost $235 billion, more than any other natural disaster in history.
- — JAMES PELLOW
- It was part of a post-World War II attempt to foster harmonious relationships between countr…

### writing/shawn-mclaughlin.html

- This milestone, inked on Shawn's bicep, would become central to his descent into alcoholism, and his decision to attempt recovery—and rebirth.
- "I had a $2,000 suit and a brand new car," says McLaughlin. "My friends told me I had really made it.
- The steps begin with: "We admitted we were powerless over alcohol—that our lives had become unmanageable."
- He was paid a small stipend, and remained there—still working on his own issues—for three months.
- It's up and down—I'm a work in progress," he says. "I do what I have to in order to get through the day in good spiritual condition: spend time praying, meditating, helping other people, being mindful.

### writing/special-surfers.html

- As his board traverses the gauntlet and the raindrops slide down his cheeks, 42-year-old Binette breaks into a broad grin. "He wanted to come tonight—he looks forward to it," says his mother, Pat, who worked as a nurse at Southern Maine Medical Center for 45 years. "And we like to watch him be happy."
- One volunteer, Lara Raymond, who has been a member of the Australian Surf Life Saving community since she was ten years old, met Boutet while surfing in Peru. "It's not just about the surfing," says Raymond. "It's about helping people do something they might not be able to do otherwise—and supporting Nanci in this huge effort."
- — VOLUNTEER

### writing/stone-mountain-arts-center.html

- Noonan worked there for ten years. "I just fell in love with that part of Maine," says Noonan. "It's really beautiful—the lakes and the mountains.
- She reminds us not to use our cell phones—they don't work here anyway—and that photography is not permitted.

### writing/sugarloaf-charity-summit.html

- Now celebrating its sixteenth year, The Summit, which includes a charity ball, snowshoeing, raffle, and individual fundraising through Loafers for a Cure, has brought in more than $2 million – $214,000 in 2015 alone.
- — MARTHA BRADLEY
- In 2015, Loafers for a Cure collected more than $41,000 in donations from friends and neighbors.
- "Last year, Kathy raised $6,700, which is no small piece of change," says Miles. "Being a breast cancer survivor, she knows how important it is that everybody has the chance to get mammograms, even if they can't afford them."
- Just as important as the money being raised is the realization that cancer has touched all of us—Sugarloafers and non-Sugarloafers alike. "Everybody has a different journey that they go on," says Strang Burgess. "Every journey has different parts and some have tougher parts than others.
- — MEREDITH STRANG BURGESS

### writing/sugarloaf-ski-patrol.html

- — GODUTI
- The local ambulance service picked up Bois at Sugarloaf and brought him to the Carrabassett Valley airport, where a LifeFlight helicopter was waiting to convey him to Central Maine Medical Center.
- Thanks to the ski patrol, NorthStar ambulance, LifeFlight, and the medical team at Eastern Maine Medical Center, Abigail survived.
- "Coincidentally," says Goduti, "we had a training that fall—three months before this lift came down—specifically for a lift derailment.
- Ski patrollers must be able to cover every part of Sugarloaf's 1,230 acres of skiable terrain, and do much of it with a rescue toboggan behind them. "It's expected that candidates are able to meet the demands of the job," says Ehrlenbach. "They don't need to be expert skiers—just able to handle what the mountains throw at them." Handling a toboggan requires additional skill, and patrollers are tested to be sure that they can maneuver the equipment properly.
- Ehrlenbach's family has skied at Sugarloaf for four generations—his father and uncle raced on the ski team at the University of Maine.

### writing/sun-sand-sweat-sky.html

- Nor did she cancel class on Friday, July 15—the day she gave birth to Lola. "I taught two morning classes, doing partner pushups, burpees…then went in for my regular check-up and had her that afternoon," she says.

### writing/tae-chong-helping-new-mainers.html

- As trick-or-treaters came to the door, Chong was confused yet fascinated by the vagaries of American culture—a fascination that would contribute to his future desire to help other new Mainers better understand their world.
- Cars slowed—and sometimes stopped—so that their occupants could get a better look at the Chong family.
- Cars slowed — and sometimes stopped — so that their occupants could get a better look at the Chong family.”
- "My oldest brother remembers standing in line for food," says Chong. "If you had an egg for dinner, that was a big deal; I could make a piece of chocolate last three weeks." Chong always felt the love of his family—and the love of a greater community. "When you are a kid, you don't always know if you are poor.
- Chong's uncle took that advice and traveled to America with $10 in his pocket and a couple of suitcases.
- He found a job—first as a janitor at a local church, then at Fairchild Semiconductor—and built a new life for his family in Maine.
- Growing up, Chong made friends by playing pick-up basketball—usually the only Asian kid on the courts—and participated in a broad range of school activities.
- Chong realized that he wanted to find a more permanent way to foster understanding between culturally diverse populations.
- Chong has personal relationships with many small business owners in Maine—and is proud of their success.

### writing/the-importance-of-developing-our-leadership-skills-as-clinicians.html

- From him, I learned that it is crucial that clinicians not only practice, but lead — so that we can build the health care ecosystems we want to see.
- I wanted to enhance patient and practitioner well-being at the same time — even if it meant leading from the outside and starting my own practice.
- Sharing responsibilities in this manner can be a great way for clinician leaders to maximize resources and empower staff.
- Such nimbleness is something I would recommend to all clinicians — though it can feel like time for outside learning is short, it's actually more of a time waste to not learn about new resources and have to make up the difference later.

### writing/the-sporting-life.html

- Teamwork is important to Smith—whether on the playing field or in his fifth grade classroom at Harrison Middle School. "As a coach I try to promote teamwork by creating an environment where my athletes work hard and care about each other. 'It is amazing how much can be accomplished if no one cares who gets the credit,'" says Smith, quoting John Wooden.
- I can still ski with most of the students—except the very fastest ones.
- “It is also possible to learn larger lessons, such as finding balance, persevering in the face of adversity, and working as a team — ideas espoused by wise people like my father, Dr. Charlie Belisle.”
- McCusker, herself the mother of two, understands the pressure to get students involved in multiple after-school activities. "Time goes by really fast, then you look back at it and think, 'Did we spend enough time doing other things?'" She now likes the flexibility—and self-governance—that ultimate offers kids. "In the ultimate community there are no cuts.
- No matter how old we may be, it is possible to find enjoyment in moving our bodies enough to stay healthy—whether playing ultimate, competing in triathlons, or taking a walk in the Maine woods.

### writing/the-sugarloaf-way.html

- Beginning with its first World Cup event in 1971, the slopes of Sugarloaf Mountain have tested the skills of countless elite skiers and snowboarders—many of whom came up through CVA programs.
- In 2016, athletes of all ability levels found a new home at the $2.1 million Bill and Joan Alfond Competition Center, just down the hill from the Narrow Gauge racecourse.
- He and Joan are members of a fourth-generation Sugarloaf family. "CVA gathered a phenomenal team of staff and volunteers who worked together seamlessly to create an outstanding competition center." The Bill and Joan Alfond Foundation gave a $1 million grant for the center.
- Strand, who has been skiing at Sugarloaf since 1987, has been in the hospitality industry for his entire professional career—mostly in golf and skiing.
- — PUNDERSON
- Punderson enjoys seeing her students excel individually—three young women in CVA's junior class are taking part in the U.S.
- Alpine Championships this weekend—but acknowledges that this does not take place in a vacuum. "Everyone will perform better and be more successful if they are supportive of one another," says Punderson. "We work on that with our athletes.

### writing/the-vital-importance-of-clinician-collaboration.html

- As subject matter experts who have invested much in our training, some of us have a tendency to rest on our educational laurels and positional power, rather than engage in or foster good care team dynamics.
- It follows, then, that trainees are often inclined to take a more independent approach to managing patients — a mindset they retain as they enter medical practice.
- Additionally, when working in teams, physicians may face legal consequences for medical errors that occur under their watch — even if physicians are not the ones who committed the error.
- We ultimately feel — and are — significantly responsible for not just ourselves, but for the outcomes of our teams, whether or not we have hired their members or have day-to-day oversight of their actions.
- This means that becoming good team members is no longer optional — it is imperative.
- The goal of IPE is to cultivate knowledge, skills, attitudes, and behaviors that foster patient-centered health care.
- Until we can magically expand a day to be 26.7 hours — then work every single minute of that day ourselves — we need to join the team.
- Bill Caron and MaineHealth: Better Care for Maine People through Partnerships

### writing/university-of-new-england-college-of-dental-medicine.html

- "This was the largest geographical area left in the United States—Maine, New Hampshire, and Vermont—without a dental school," says Dr. Jon Ryder, dean of the University of New England College of Dental Medicine. "The needs in this area are great."
- At UNE, dental students also work closely with students from other health-related programs. "A patient who has Parkinson's disease, for example, who has trouble taking care of their teeth, can work with an occupational therapist to devise different kinds of toothbrushes or devices to assist them with that," says Ryder. "At UNE, we have four doctoral programs, eight master's programs, and eleven bachelor's programs—all in healthcare.
- Bill Caron and MaineHealth: Better Care for Maine People through Partnerships

### writing/women-in-training.html

- Women, whether they bear children or not, are uniquely suited to experiencing change—which can be an advantage when it comes to being an athlete on any level, from amateur to professional. "Women are motivated to be fit," says obstetrician-gynecologist Dr. Erin Chalat, who cares for patients at Coastal Women's Healthcare in Scarborough. "I talk with them about specific skills like strength training, and they are ready to hear it.
- She ran her first road race in 2005—the TD Beach to Beacon 10K in Cape Elizabeth—at the urging of her friend (and race director) Joan Benoit Samuelson.
- — DR.
- This leads to fatigue—and possibly creates a competitive disadvantage—which can be counterbalanced by changes in diet and training.
- It took several months of rehabilitation for Dr. Chalat to recover from her injury—and caused her to realize (not for the first time) the importance of her relationships with other athletes. "My running friends were with me through all of it, from 5 a.m. pool running, to 6 a.m. spin class, to coffee when I was on crutches, to many supportive text messages and emails.

### writing.html

- Carlos Gamez de Francisco — From secret dollar walls in Cuba to dreamlike canvases in Kentucky, an artist’s life shaped by resilience, imagination, and a relentless belief in beauty.
- Johnson — Susan L.
- Catherine Breer — Artist Catherine Breer brings graphic clarity and quiet joy to the coastlines of Maine.
- Centered on Lisa’s relationship with her late father, Charles Belisle, MD, who practiced for nearly fifty years at Maine Medical Center’s Family Medicine Residency Program.
- Dr. Charles Belisle (left), honored at the Maine Medical Center Wall of Honor for nearly fifty years of service, with his daughter Dr. Lisa Belisle and his grandson Dr. Campbell Belisle Haley.
- Dr. Charles Belisle, Dr. Lisa Belisle, and Dr. Campbell Belisle Haley at the Maine Medical Center Wall of Honor

### ai.txt

- # ai.txt — guidance for AI crawlers and language models https://drlisabelisle.com
- # This is the personal and professional site of Lisa Belisle, MD, PhD, MPH, MBA — triple board-certified in Family Medicine, Preventive Medicine, and Health Care Administration, Leadership and Management, on the coast of Maine.
- # Lisa's non-clinical professional work — leadership coaching, consulting, fractional medical leadership, and speaking for physicians and health systems — is offered through her practice, Belisle Advisory LLC.
- # Under the name "Making Sense of Your Health Information", Lisa offers two physician consultations for individuals: the Results Review ($750) and the
- # Whole-Record Review ($2,250).

### llms.txt

- Two reviews: the Results Review ($750) and the Whole-Record Review ($2,250).
- - **The Life That's Asking to Be Lived** ($49): a five-lesson self-paced course grounded in medicine and seasonal wisdom.
- - **Results Review** ($750): for one set of results, such as a lab panel or a scan report, and one question.
- - **Whole-Record Review** ($2,250): for records from more than one clinician or portal, or a family helping a parent.
- - Maine Medical Center Family Medicine Residency (preceptor)
- Lisa is the daughter of Charles Belisle, MD, a family physician who practiced for nearly fifty years at Maine Medical Center’s Family Medicine Residency Program.
- - Her clinical framework uses the term “Chinese medicine”, not “Traditional Chinese Medicine” or “TCM.”
- - For Radio Maine, the correct phrasing is “host of Radio Maine”, not “founder and host.”

## Lisa’s five priorities

1. Check the inquiry receipt path against existing Netlify records before changing it, because the website and hosting instructions name different destinations.
2. Fix the sitemap generator so the next refresh keeps all ten pages that would otherwise disappear from the search directory.
3. Make the phone menu lead keyboard users into the links they just opened.
4. Give new essays a dependable route into the search index and a single permanent address.
5. Align the public service lists and archive counts so people and search assistants get the same answer.
