# SafeNest

> **v17 redesign (2027-01-01).** Scroll-driven landing page: pinned hero where
> the camera flies into a real-time 3D laptop, a fixed side column, words that
> light up as you read, sideways cyber basics, stacking sheets and a particle
> shield. Landing layout is `motion.css`, choreography is `motion.js`, all
> features stay in `app.js`. The 3D pictures and loops in `assets/media/` were
> modelled and rendered for SafeNest in Blender. Pause animations, or a reduced
> motion setting, gives a complete still page. Saved data format is unchanged.
> Fonts are self-hosted (Inter, Source Serif 4, Noto Nastaliq Urdu; SIL OFL).

Simple cybersecurity for small businesses in Pakistan. English and Urdu.

A company creates an account, tells SafeNest about its business, and SafeNest
checks its security, gives a score out of 100, sorts the risks by priority
(High, Medium, Low), and gives simple steps to fix them.

University project for **Innovation Entrepreneurship, UMT Lahore**.
Team **Group G**: Arham Sarfraz (CEO), Aneeza Yousaf (CTO),
Hadi Kashif (Cybersecurity Manager), Monaim Khalil (Operations Manager),
Jawaria Fazal (Marketing and Business Development Manager).
Mentor: Sir Fahad Irshad.

## How to run

No install, no build step. Open `index.html` in any browser.

Or serve the folder, for example:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Click **See the demo** on the home page to open the demo company
(Noor Traders, Lahore) with sample data for presentation.
Demo login if asked: `demo@safenest.pk` / `demo1234`.

## What works

- Landing page: how it works, features, method, team, six packages ($0 trial, $149 Basic, $299 Professional, $799 Enterprise, $150/incident Reactive, $250 setup + $299/month Recovery), FAQ,
  contact form (validates and saves the enquiry).
- Company account: sign up, log in, log out, one-click demo account,
  password show/hide, profile edit, profile picture upload, change password,
  automatic session timeout after inactivity.
- Business onboarding: type, size, city, digital activities. The assessment
  questions change based on these answers.
- Assessment: 16 weighted questions, score out of 100, risks sorted
  High / Medium / Low with reasons.
- Step-by-step improvement plan with checkboxes and progress bar.
- Progress tracker: chart of previous vs current scores, full history.
- Scheduled reassessment: pick a date, get a reminder banner and
  notification when it is due.
- Urdu + English toggle for the main interface and guidance (RTL for Urdu).
- Network user monitoring: users, devices, IP, online/offline/blocked,
  block and unblock.
- System logs: successful logins, failed logins, access requests.
- Suspicious activity detection: rules over the logs (repeated failed
  logins, night-time access, unknown devices) create alerts.
  Alert status can be changed; alerts can become incidents.
- Incident management: create, assign analyst, add notes, change status.
- Threat intelligence: dangerous IPs, fake domains, attack methods,
  severity, plain advice, block/unblock.
- SOC analyst scoreboard computed from incident work.
- Dark/light mode, notifications with mark-as-read, global search,
  date filter, sort by clicking table headers, CSV export
  (logs, incidents, assessment), refresh button that adds a new log event
  and re-runs detection, dashboard customization (toggle widgets),
  activity history, help/support, full-screen mode, pause animations,
  larger text, reduced-motion support.
- Everything saves in the browser with localStorage, so a class demo
  works with no server and no internet. Reset demo data is in
  Profile and settings.

## Tech

Plain HTML, CSS, and JavaScript. Three files: `index.html`, `styles.css`,
`app.js`, plus an `assets/` folder with the hero hand images and real
product screenshots used on the home page. Charts are hand-drawn SVG.
The starfield is a small canvas. Scrolling uses a small hand-written
inertia and scroll-scrub engine in `app.js` (no libraries).
No frameworks, no CDN, so it opens anywhere and can be hosted free on
GitHub Pages.

## Honest limits of this prototype

This is a university prototype, not a live security product yet.

- Data lives only in the visitor's own browser (localStorage).
  There is no server and no shared database.
- Passwords are only lightly hashed in the browser for the demo.
  A real product must do authentication on a secure server.
- Network, log, and threat data in the demo is realistic sample data.
  The demo does **not** really monitor a live company network.
  The real product needs small agents on company devices, a secure
  server, real login protection, and clear privacy rules before any
  business pays.

## Photo credit

The hero and finale visuals are original SVG/CSS artwork drawn for
SafeNest (shield in an eclipse ring). An earlier version used a hands
photo by cottonbro studio, Pexels (photo 6153354, free license); it is
no longer shown on the site. Product screenshots in `assets/` are our
own SafeNest screens.

## Release note
Cache-busting: index.html loads styles.css, motion.css, app.js and motion.js with ?v=17. Bump the
version number on all four every release so browsers never mix a new
page with old cached code.

## Credits (v8)
- 3D laptop model: MacBook model by Ksenia Kondrashova, https://ksenia-k.com (free model from her Three.js template), self-hosted at `assets/laptop-model.txt` (the .glb model stored as base64 text so the site uploads as text files; app.js decodes it in the browser). Screen shows our own SafeNest dashboard screenshot.
- Libraries self-hosted in `assets/vendor/`: Three.js (MIT), GSAP + ScrollTrigger (GreenSock standard licence), Lenis (MIT). No CDN dependency; bump `?v=` in index.html on every release.


## v9 teacher feedback
- Subscription/pricing moved first after hero, value band added, tagline: The Future of Security Operations.
- Alignment system: shared wrap/padding, equal cards, no offset work cards.

## v10 group feedback
- New main logo: nest-in-shield brand mark (inline SVG, crimson + ink) with
  SAFENEST / Security Operations lockup in header, menu, footer and loader;
  matching SVG favicon.
- Works screenshots open in a lightbox (click/tap/Enter): full-size screen,
  title, prev/next, arrow keys, Esc/backdrop close.
- Language audit: English mode shows only English in the dashboard
  (fixed a "Teach team" tag that always showed Urdu); Urdu mode translates
  seeded demo records (devices, alerts, incidents, threat names/advice,
  notifications, activity) at display time, so old saved demo data is fixed too.

Final QA (2026-12-30): 103 automated checks pass on phone, tablet, laptop
and desktop. Fixed a scroll freeze in the dashboard (smooth-scroll now runs
only on the landing page) and phone dashboard layout.

## v13 content upgrade (2027-01-01)
- Cyber basics section: SOC, SIEM, alert, incident, vulnerability, endpoint
  in plain words, plus a 5-step how-it-works flow.
- 15 specializations grid; certifications as honest roadmaps (professional:
  Security+, CySA+, CEH, GCIH, CISSP, CISM; organizational: ISO/IEC 27001,
  SOC 2 Type II, ISO 9001, ISO/IEC 20000-1) — targets, not claimed held.
- Frameworks: ISO 27001, NIST CSF, CIS Controls, MITRE ATT&CK, ISO 27035.
- Company targets band (99.9% uptime target, 24/7, 15 min acknowledgement,
  100+ endpoints capacity; labelled illustrative targets) + 12 metrics tracked.
- Financials: mix 50% Basic $149 / 35% Professional $299 / 15% Enterprise $799 = $299/company/month average; fixed costs $2,500/month, variable $40/company, 87% margin, break-even 10 companies. Reactive ($150/incident onwards) and recovery setup ($250 onwards) are extra revenue.

- v14 USD prices (2027-01-01): all site prices converted to USD at an
  approximate planning rate of Rs 280 = $1.
- All new text in English + Urdu; menu updated to 11 links.
