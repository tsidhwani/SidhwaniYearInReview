# Sidhwani Year in Review: project context

Last updated: December 27, 2026

Read this before writing any code. It covers the goal, what has been decided, what is only proposed, and the content facts already worked out. Items marked "Decided" came from Tapan. Items marked "Proposed" are suggestions he has not signed off on, so ask before treating them as final.

Companion file: `content/2026.md`, the full 2026 text with paragraph IDs and photo positions.

## 1. Goal

Every year Tapan's dad, Sanjay, writes a year-in-review document for the family and shares it with family and friends, until now as an emailed PDF. This project puts all of them on one private website.

The site has two jobs, in this order:

1. Keep every year's document in one place, easy to click through.
2. Bring each one to life with better visuals and light interaction, without touching the writing.

The audience is family and friends of all ages, many on phones, who mostly visit around the end of December. It should feel like a family keepsake, not a dashboard.

## 2. Decisions so far

| Topic | Status | Detail |
|---|---|---|
| Prose | Decided | Sanjay's writing stays intact, word for word |
| Year navigation | Decided | Opens on the latest year; visitors can go back through earlier years |
| Visuals | Decided | Improve layout and photo presentation |
| Travel | Decided | A small globe showing countries visited, starting with Tapan's semester abroad |
| People | Decided in principle | Click Shubhra, Sanjay, Dhruv or Tapan to see where they appear; exact interaction still open |
| Access | Decided | Only approved people can view the site |
| Login | Decided | Email in, one-time code back, if the email is on the approved list |
| Unknown emails | Decided | Visitor can request access; the request goes to Tapan and Sanjay |
| Cost | Decided | Free, and able to stay up indefinitely |
| Hosting | Leading choice | Vercel for the site, Supabase for access and private storage |
| Framework | Proposed | Next.js with TypeScript |
| Themes across years | Proposed | See section 4 |

## 3. Rules that should not be broken

- Never rewrite, shorten, summarize or correct the prose. That includes typos. Flag them for Sanjay instead.
- Do not show AI-written captions, summaries or headings as if Sanjay wrote them.
- Every feature must work around the text. The letter should read well from top to bottom with no interaction at all.
- No text, photo or year data may be reachable without logging in, including by direct URL.
- Keep the repo private. It holds family names, travel, health details and photos.
- Never commit secrets, the approved email list or access requests.

## 4. Features

### First version

1. Year switcher. The latest year loads first, with earlier years one tap away. Each year shows its own title, such as "2026: Experiences, life changes, work…maxxing". Adding a year should mean adding content files, not new page code.
2. Reading page. Full text in the original order, with photos beside the paragraphs they belong to.
3. Globe. Tapping a place in the text moves the globe there and shows any matching photos. Tapping the study abroad paragraph can play Tapan's semester in order: Paris, Kyoto, Rome, with trips branching from each hub.
4. Login, access requests and a small admin page.

### Next

5. People filter (proposed interaction). Tap a name and that person's passages stay lit while the rest dims. The text stays in place, so context is never lost.

### Later, once older years are loaded

6. Themes across years: the "just the two of us" Labor Day trips, Thanksgiving, the family's big trips.
7. A globe that fills in from the first year onward.
8. A view of one person across every year.

### Quality bar

- Design for phones first. Comfortable text size, large tap targets, keyboard support, alt text.
- Respect reduced-motion settings, and offer a plain list of places as an alternative to the globe.
- Load the globe only when needed, so it never slows down reading.
- A print view would be a good touch for anyone who still wants paper.

## 5. Login and access flow

1. Visitor enters an email.
2. The server checks it against the approved list.
3. On the list: send a one-time code, verify it, start a session.
4. Not on the list: show a request form asking for name, email and how they know the family.
5. Save the request and email both Tapan and Sanjay.
6. Either of them approves or declines on an admin page. On approval, the visitor gets an email saying they can log in.

Tapan built a similar flow for his Top G Sportsbook site, where scripts run in Supabase added approved emails to a list. Look at that project first and reuse what works.

Implementation notes:

- Check the list on the server. Hiding things in the browser is not access control.
- In Supabase, `signInWithOtp` creates an account for unknown emails by default. Set `shouldCreateUser: false` and create the user on the server when approved.
- The Supabase email template must include the code (`{{ .Token }}`), or people will get a link instead.
- Check the approved list on every content request too, so removing someone takes effect right away.
- The email linked to a request should open the admin page. Do not approve from a link click alone, because email scanners open links automatically.
- Limit repeated code requests and access requests.
- This flow reveals whether an email is approved. That seems acceptable for a family site, but it is a deliberate tradeoff.

## 6. Proposed architecture

| Need | Approach |
|---|---|
| Text and tags | Files in the private repo, one folder per year, rendered on the server only after the login check |
| Photos | Private Supabase Storage bucket, served with short-lived signed URLs |
| Database | Two small tables to start: `approved_emails` (email, name, role) and `access_requests` (name, email, relationship, status, timestamps, reviewed by) |
| Row-level security | On for every table; the service role key stays on the server |
| Globe | Compare `d3-geo` (light, flat-shaded) with `react-globe.gl` (3D, heavier) on a real phone before choosing |

Two easy mistakes: putting photos in `public/`, which makes them open to anyone with the URL, and statically generating the year pages, which can publish the text outside the login. Also set the site to `noindex`.

Suggested layout:

```
PROJECT_CONTEXT.md
content/
  2026.md
  2026.tags.json      people, places, audience by paragraph ID
  2025.md ...
source-docs/          original Word and PDF files
app/                  site code
supabase/migrations/
```

Section-level visibility (proposed): give each paragraph and photo an audience of `everyone` or `family`, so sensitive parts can be limited without editing the document.

## 7. Hosting and cost

Limits checked December 27, 2026. Recheck before relying on them.

| Service | Free allowance | Watch for |
|---|---|---|
| [Vercel Hobby](https://vercel.com/docs/plans/hobby) | 100 GB data transfer and 1M function calls a month | Meant for personal, non-commercial use (confirm in the terms). Going over can pause the site, and it [does not resume by itself](https://vercel.com/docs/limits/fair-use-guidelines) |
| [Supabase Free](https://supabase.com/pricing) | 500 MB database, 1 GB file storage, 5 GB egress a month | Pauses after a week of low activity; two active projects maximum, and Top G may use one. Pro is $25 a month |
| [Resend Free](https://resend.com/docs/knowledge-base/resend-sending-limits) | 100 emails a day, 3,000 a month | Needs a domain you own |

- Pausing is the main risk, because this site will be quiet for most of the year. Schedule a daily job that runs a real database query. Vercel's free plan [allows scheduled jobs once a day](https://vercel.com/docs/cron-jobs/usage-and-pricing), though its docs call Cron Jobs a legacy feature and point to Schedules. Check that the job actually prevents pausing.
- Supabase's [built-in email sender](https://supabase.com/docs/guides/auth/auth-smtp) only reaches members of the Supabase project team, at 2 messages an hour. A separate sender is required. Options: whatever Top G uses, Resend with a domain, or a Gmail account with an app password, which needs no domain.
- A custom domain is optional, roughly $10 to $15 a year. It is the only expected cost.
- Resize photos for the web to stay inside storage and transfer limits. Keep the originals elsewhere.
- Free plans can change. Keep text in the repo and a separate backup of photos so the site can move.

## 8. People

| Person | Role | Times named in 2026 |
|---|---|---|
| Sanjay | Dad and author. "I" in the text is him | 9 |
| Shubhra | Mom | 9 |
| Dhruv | Son, started medical school at Wayne State | 10 |
| Tapan | Son, building this site | 4 |

- Julia appears often with Dhruv (4 mentions).
- Do not build the people filter on name search alone. Much of the text says "we", "us", "our" or "the boys" (Dhruv and Tapan), and "I" means Sanjay. Tag people by paragraph and have Tapan review the tags.
- Names inside phrases such as "Sanjay's dad" are about someone else as well.
- The correct spelling is Shubhra.

## 9. Places in 2026

Counting the document and Tapan's list below, the family's 2026 covers 12 countries: United States, France, Germany, Norway, United Kingdom, Italy, Spain, Japan, South Korea, Philippines, India and Panama.

### Tapan's semester abroad

The document names only the three hubs. The trips came from Tapan directly, so show them as an added map layer and not as part of Sanjay's text.

| Hub | Trips |
|---|---|
| Paris, France | Edinburgh; London; Berlin; Norway (city not given yet) |
| Kyoto, Japan | Tokyo; Osaka; Niseko; Seoul, South Korea; Manila and Boracay, Philippines |
| Rome, Italy | Florence; Naples; Barcelona, Marbella and Ibiza, Spain |

The hub order is confirmed. The order of trips within each hub is not.

### Places in the document

| Paragraph | Places | Who |
|---|---|---|
| p02 | West Palm Beach, Miami | Sanjay, Shubhra |
| p03 | Las Vegas, Red Rock Canyon | Sanjay, Shubhra |
| p04 | Paris, Kyoto, Rome | Tapan |
| p05 | Sun Valley | Sanjay, Dhruv |
| p07 | India, Agra (Taj Mahal) | Shubhra |
| p09 | Austin | Shubhra |
| p10 | San Francisco, Los Angeles, Detroit | Dhruv, Julia |
| p11 to p14 | Rome, Pienza (Tuscany), Lake Como | Family |
| p15 | New York | Family |
| p16 | Detroit | Dhruv, Shubhra |
| p17 | Bombay, Lonavla | Sanjay |
| p18 | Berkshires; Bombay | Shubhra; Sanjay |
| p19 | Scotland, Edinburgh | Sanjay, Shubhra |
| p20 | Rishikesh; parents' homes | Shubhra; Sanjay |
| p22 | New York City | Shubhra, Sanjay |
| p24 to p25 | Panama: Buenaventura, Panama City, Panama Canal | Family |
| p26 | Indiana | Dhruv |

Ireland and Switzerland (p19) are mentions of earlier trips. Do not plot them for 2026.

## 10. Source documents

- 2026 is a Word file and the only year available so far. Tapan is gathering the older ones, probably PDFs.
- He believes the first was 2020, which would make seven documents. This is unconfirmed.

### Warning: standard converters lose text

Nearly half of the 2026 prose (719 of 1,512 words, excluding the title) sits inside Word text boxes. Pandoc silently drops all of it. Exporting to PDF with LibreOffice cuts off a long text box and loses the end of p09 and all of p10 to p14. Use `content/2026.md`, which was read from the document's XML. For other years, compare the extracted text against the original by eye.

### Photos

- 2026 has 19 photos, at `word/media/` inside the .docx (rename it to .zip to open).
- They are small, at most 725 px wide. Ask Sanjay for the originals.
- Eleven are stored sideways or upside down, and Word rotates them for display. Rotate the extracted files clockwise as listed:

| Rotation | Files |
|---|---|
| 90° | image3, image4, image5, image8, image9, image13, image16, image19 |
| 180° | image10, image11, image14 |
| None | image1, image2, image6, image7, image12, image15, image17, image18 |

## 11. Check with Sanjay

- p18 describes his father's fall and surgery, and image12 shows him in a sling. Keep both out of anything shared until Sanjay decides whether they are for everyone, family only, or left off. The same question may apply to other sections.
- Is he comfortable with friends who are named or pictured appearing on the site?
- Possible typos, to fix only if he agrees: "MD program as Wayne State University" (p06), "seems to widened" (p04), "as received their favorite flavors" (p25).
- Who goes on the first approved list?
- Can he share original photos and the older documents?

## 12. Needed from Tapan

- Older year-in-review documents
- The Norway city, and photos from each stop abroad
- How Top G sends its login codes (Supabase, Authentication, SMTP settings)
- Whether a Supabase project slot is free
- Whether to buy a domain

## 13. Build order

1. Set up the private repo with this file, `content/2026.md` and the source documents.
2. Build the 2026 reading page and year switcher locally. Use clearly marked placeholders for other years.
3. Add the globe and tappable places.
4. Show Sanjay and adjust. Do this before building login, on a local machine or a protected preview.
5. Add login, access requests, the admin page and private photo storage.
6. Set up the daily job, then test access while logged out, including direct photo URLs.
7. Load older years, then add the people filter and themes.
8. Invite people.

The first version is done when an approved relative can log in on a phone, read all of 2026, explore the globe and switch years, and an unapproved visitor can see nothing except the login and request pages.

## 14. Working style

- Tapan likes to talk through choices before big changes. Raise tradeoffs early and push back when something looks wrong.
- Work in small steps he can look at, and improve the design with each one.
- Interface copy should be plain and warm, with no em-dashes and nothing that sounds AI-written. This applies to new copy only, never to Sanjay's text.
