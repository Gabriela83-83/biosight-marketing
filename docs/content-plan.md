# BioSight content plan

## Agreed direction

BioSight is specialist software for falconers and avian care teams. Keep the
existing site, six themes, falcon illustrations and approved button styling.
Tutorials is the place to see BioSight in action. Remove demo requests as a
marketing CTA; do not offer a personal walkthrough as a fallback.

## Pass 1: Home, shared navigation and Tutorials

- Keep “Every falcon. From egg to lifelong care.”, the falcon artwork and the
  BS-024 sample record on Home.
- Use one useful action per lifecycle stage. Remove the repeated connected-record
  diagram and separate clinical preview. Replace the operations cards with one
  paragraph naming the people BioSight serves. Remove the closing demo panel.
- While no video is playable, Home's main button is **Explore BioSight**, linking
  to `features.html`; the quiet link is **View upcoming tutorials**, linking to
  `tutorials.html#upcoming-tutorials`.
- Tutorials remains a dedicated **BioSight video library** with the six existing
  workflow categories and individual cards; the concise topic list is superseded.
- Give each card a task-based title and one sentence explaining what the viewer
  will learn. Unuploaded recordings show a small **Coming soon** label and no play
  icon, inactive player or invented duration.
- Publish each actual recording supplied by the owners independently. Retain a
  stable section ID per card. No hosting provider is selected in this pass.
- Available recordings get a playable video with accessible controls, keyboard
  operation and space for verified duration, captions and transcript. Populate
  those details from the recording; do not publish empty controls or links.
- Feature **Getting started with BioSight** at the top once that recording is
  ready, moving its existing card rather than duplicating the video.
- Until the first recording is live, Home keeps **Explore BioSight** →
  `features.html` and **View upcoming tutorials** →
  `tutorials.html#upcoming-tutorials`.
- Once any video is live, change Home's main button to **Watch a tutorial** and
  link directly to that published card's section (for example,
  `tutorials.html#getting-started` when that recording is available). Keep
  **Explore features** → `features.html` as the secondary link then. Never link
  the main watch action to an unuploaded video.
- No **Request a Demo** or personal-walkthrough fallback on Home or Tutorials.
- Review the desktop/mobile card preview before applying this Tutorials revision.
  The existing live Tutorials page remains unchanged at this review stage.
- Link header logos to Home. Desktop and mobile navigation have the same seven
  destinations. Add Tutorials to every footer. Remove the shared demo buttons.
- Keep Contact reachable for pricing and general enquiries. Preserve the existing
  local draft, copy and edit behaviour and disclosure that nothing is sent.
- Other pages receive shared navigation changes only. About, Pricing and Privacy
  content remain for later passes; Features and Solutions content also remain.

## Features and Solutions pass: implemented locally

Features is now the first-visit overview, with the original illustrated section
structure and a six-link feature index. No licence inclusions or new commercial
promises have been added.

- Breeding: retained clutch/egg records, parentage, candling, egg weights and
  hatch. Moved the useful Solutions explanation about continuing into rearing
  and development; removed the duplicate chip list.
- Bird records/husbandry: retained identity, rearing, feeding, observations and
  weights. Added a labelled illustrative keeper handover: review earlier weights
  and feeding notes before adding the next entry. Removed the duplicate list.
- Facilities: retained occupancy, movements and configured environmental
  profiles. Explicitly distinguished configured conditions from live sensor
  readings; removed the status-like dot from the profile illustration.
- Clinical/diagnostics: grouped in one section with clear Imaging and Laboratory
  subsections. Retained examinations/notes, samples, necropsy records, X-ray, CT,
  endoscopy and the existing laboratory study types. Added a second labelled
  illustrative example: review husbandry history, record an examination and
  sample, then add the laboratory report.
- Teams/access: merged the organisational audience details into existing cards
  for teams/facilities, global search, browser access and app languages.
- AI: kept the existing Analyze/Ask scope within Incubate in a short note, while
  distinguishing broader capabilities still in development.
- Cut repeated workflow lists, extra connected-history summaries, generic visual
  footers, the duplicate large closing panel and all demo-request/walkthrough
  CTAs from Features and Solutions.
- Features links to **View upcoming tutorials** because the live Tutorials page
  has no playable recording. The separate card-library proposal is still a
  preview awaiting review; this pass does not publish it.
- Home's current **Explore BioSight** / **View upcoming tutorials** actions and
  future **Watch a tutorial** publication rules are unchanged.

### Navigation and old Solutions routes

After the useful material was merged, Solutions was removed from desktop,
mobile and footer navigation on all eight pages. Contextual About and Contact
links now go to `features.html#operations`; Features has direct links for its
other sections.

The repository is a static site with no hosting redirect configuration present.
`html/solutions.html` is therefore a compatibility page, with a small
`scripts/solutions-redirect.js` mapping. It uses `location.replace` so Back does
not loop through Solutions, preserves remaining query parameters and uses only
fixed local destinations. Without JavaScript, ordinary links and the original
audience IDs remain available on the compatibility page.

| Old route | Destination |
| --- | --- |
| `solutions.html` | `features.html` |
| `solutions.html#solution-audiences` | `features.html#feature-sections` |
| `solutions.html#breeding` | `features.html#features-overview` |
| `solutions.html#husbandry` | `features.html#bird-records` |
| `solutions.html#veterinary` | `features.html#clinical` |
| `solutions.html#organisations` | `features.html#operations` |
| Unknown or malformed fragment | Feature index |

Existing Features anchors are retained, including `#features-overview`,
`#bird-records`, `#facilities`, `#clinical` and `#diagnostics`. New direct anchors
include `#imaging`, `#laboratory`, `#operations` and `#incubate-ai`.

## Home material to carry forward

The removed Home sections contained these details; preserve useful information
in Features rather than reintroducing extra Home sections:

- Breeding: parentage and incubation linked to the bird.
- Husbandry: feeding and daily care.
- Clinical example: examination/notes → blood sample collection → laboratory
  report, all associated with the BS-024 patient. Keep sample labels if reused.
- Diagnostic modalities: X-ray, CT and endoscopy.
- Samples, laboratory studies and reports.
- Organisational access: multiple teams/sites, modern-browser access and English,
  Italian and Arabic in the app. Do not imply the website is fully translated.
- Onboarding support: planning, setup and support. Confirm scope before stating
  what is included on Pricing or Contact.

## Remaining demo wording: deliberately deferred, not endorsed

Shared navigation and the revised Home/Tutorials pages no longer request demos.
The following legacy content must be addressed in its relevant page pass:

| Location | Remaining wording / action |
| --- | --- |
| `html/features.html` | Resolved in the Features/Solutions pass: feature index and upcoming-tutorial links; no demo requests. |
| `html/solutions.html` | Resolved in the Features/Solutions pass: compatibility routing and ordinary Features links only. |
| `html/pricing.html`, closing section | “Request a Demo” and accompanying “We'll show you…” copy; replace with pricing/general enquiry help. |
| `html/contact.html`, title and metadata | “Contact & Demo Enquiries” / “demo and general enquiry options”. |
| `html/contact.html`, introduction | “arranging a demo”. |
| `html/contact.html`, enquiry topics | “See Biosight in action” and discussion of workflows; Tutorials should own watching the product. |
| `html/contact.html`, topic selector | “Request a demo”; remove in the Contact copy pass while retaining pricing/general options and draft/copy/edit behaviour. |
| `scripts/i18n.js`, English | `ctaDemo`: “Watch demo”; `heroCtaPrimary`: “Schedule a walkthrough”; `tierGrowthCta`: “Book a demo”. |
| `scripts/i18n.js`, Italian | `ctaDemo`: “Guarda la demo”; `heroCtaPrimary`: “Programma una demo”; `tierGrowthCta`: “Prenota una demo”. |
| `scripts/i18n.js`, Arabic | Corresponding `ctaDemo`, walkthrough `heroCtaPrimary`, and `tierGrowthCta` strings at the equivalent translation entries. |
| `html/privacy.html`, illustrations/previews | Existing “Video demos…Coming soon” explanation should be aligned with the tutorial wording in its later pass. This is informational, not a demo-request CTA. |

Translation strings are a legacy catalogue, not evidence that all current page
content is translated. Shared navigation uses consistent English labels in this
pass; translation of all marketing copy remains a separate task.

## About: confirmed facts for the later pass

We built BioSight because we couldn't find one place for falconers to keep a
bird's full history. Russ builds the app. Gabriela leads the website and its
design. The story must reflect both contributions. Do not present Gabriela's
role as incidental or imply that Russ alone created the whole BioSight project.

Keep their roles clear, describe the origin in their shared voice, and connect
values to practical decisions rather than repeating the product workflow list.

## Other later passes

- Pricing: explain the confirmed scope of the price and billing, rather than
  repeating Features. Confirm limits, tax, support and cancellation details.
- Contact: practical pricing/general enquiries and a verified contact route;
  preserve the preview disclosure until a real sending destination is configured.
- Privacy: update to match actual contact and video-hosting behaviour when those
  change. Do not claim a sending service or video platform is already configured.

## Pass 1 verification

- Checked all eight pages: desktop/mobile destination parity, linked Home logos,
  Tutorials in every footer, Solutions retained, no shared demo-request buttons.
- Checked 216 local links and their fragment destinations.
- Home and Tutorials fit 320, 390, 600, 700, 768, 900, 1024 and 1440px viewports in
  all six themes, without page overflow or clipped main-content links.
- Checked Home's exact headline, one BS-024 sample record, six lifecycle actions,
  Features CTA and upcoming-tutorial destination.
- Checked no fake video players or walkthrough CTA remain on Tutorials.
- Keyboard checks: visible main CTA focus, tab to the tutorial link, Enter to its
  destination, mobile menu focus order, Escape dismissal and restored focus.
- Contact pricing/general-enquiry draft, copy, edit and stale-draft clearing work;
  no submission request is made. The contact script and form are unchanged.
- Compared main content with the pre-change snapshot: Features, Solutions, About,
  Pricing, Contact and Privacy bodies are unchanged.
- No JavaScript errors observed in these checks.
- Before/after desktop and mobile screenshots are in
  `previews/content-pass-1/index.html`.


## Tutorials library revision: approved preview

Original preview: `previews/tutorials-library.html`. Its approved six-card main
content and layout are now applied to `html/tutorials.html`, retaining the current
shared navigation. No recordings have been supplied or fabricated, and no
video-hosting service has been chosen. Earlier topic-list screenshots remain a
historical record, not the current Tutorials layout.

| Workflow category | Card title | What the viewer will learn |
| --- | --- | --- |
| Getting started | Getting started with BioSight | Learn how to find a bird and navigate its record. |
| Breeding & incubation | Follow an egg from parentage to hatch | Learn how to review parentage, record incubation checks and add hatch outcomes. |
| Bird records & husbandry | Record feeding, weights and observations | Learn how to add daily care entries to a bird's record. |
| Enclosures & environment | Review enclosures and bird movements | Learn how to check occupancy, follow movements and review environmental profiles. |
| Veterinary & clinical | Review a patient and record an examination | Learn how to review a bird's history and record clinical observations. |
| Diagnostics & laboratory | Follow an investigation from request to report | Learn how imaging and laboratory studies link requests, findings and reports to the patient. |

Publication layout: the existing card media area becomes the real player; retain
its title and learning sentence. Put duration and caption availability beneath
the player, with a transcript below. Use a full-width featured card at the top for
Getting started when ready, followed by the other workflow cards. Upcoming cards
remain visible, without play icons. The preview contains an inert publication
template to show where verified media details will go; it makes no media requests.

## Features/Solutions pass verification

- Checked 189 local links and fragment destinations across the eight live pages.
- Desktop/mobile navigation matches on every page: Home, Features, Tutorials,
  Pricing, About and Contact. Solutions no longer appears in live navigation or
  contextual links; the old URL still works through compatibility routing.
- Features fits 320, 390, 600, 700, 768, 900, 1024 and 1440px widths in all six
  themes without horizontal page overflow or clipped main-content links.
- Confirmed exactly two labelled workflow examples, retained sample labels,
  clinical/diagnostics nesting, environmental-profile clarification and absence
  of demo-request or walkthrough CTAs on Features and Solutions.
- Checked visible keyboard focus, feature-index and section jumps, mobile-menu
  focus and Escape behaviour, and keyboard theme selection.
- Checked the base Solutions route and all five old content anchors, unknown and
  malformed fragments, query preservation and Back navigation without a loop.
- With JavaScript disabled, the compatibility page retains its original audience
  IDs and working links to the Features destinations.
- Home, Tutorials, Pricing and Privacy bodies are unchanged. About and Contact
  receive contextual-link updates only; no form or contact-script changes.
- No JavaScript errors observed in the checks.
- Desktop/mobile before-and-after screenshots: `previews/features-pass/index.html`.

## About pass: approved and applied locally

The approved three-section preview has been applied to `html/about.html`, with
its layout rules in `css/about.css`. The earlier preview and screenshots in
`previews/about-pass/` remain a historical wording review, not the final copy.
All six themes, existing typography, the peregrine illustration, shared
navigation and simple closing Contact link are retained.

1. **Why we built BioSight**: keep the approved shared origin story verbatim,
   including the weight/feeding-history handover example. No separate purpose
   section or feature list.
2. **The people behind BioSight**: matching cards and equal space. Russ’s approved
   profile is unchanged, including his software engineering, falconry and wildlife
   conservation details. Gabriela’s final profile reads:

   “Gabriela designs and builds the BioSight website. She explains what the app
   does and shows how it can fit into the day-to-day work of falconers and care
   teams.”

3. **What matters to us**: replace the two draft statements with the final copy:

   **Care for the bird throughout its life.** What happens during incubation and
   rearing can still be useful years later. We want people to be able to look back
   at that history whenever they need it.

   **Respect people’s time.** Recording a weight or finding a hatch date should be
   quick and straightforward, even on a busy day.

The concrete handover example stays in the origin story only. The main content
ends with **Contact** → `contact.html`, without a sales panel, demo request or
personal-walkthrough CTA. No changes to the Contact form or its draft/copy/edit
behaviour are part of this pass.

Verification: checked the final copy against the supplied wording, preserved the
origin story and Russ’s profile verbatim, checked wrapping at 320, 390, 700, 768,
1000 and 1440px in all six themes, and followed the closing Contact link using
keyboard focus and Enter. The link reaches the existing Contact form; no
JavaScript errors were observed.

## Pricing and Contact pass: local preview for review

No live HTML, shared styles or contact script has been edited for this proposal.
Review desktop/mobile screenshots and the outstanding decisions at
`previews/pricing-contact/index.html`. Interactive previews are `pricing.html`
and `contact.html` in that directory and reuse all six existing themes. Links
between those two pages stay within the preview; Features links use the live
Features page.

Pricing keeps £20/month and £200/year prominent, with the comparison
£20 × 12 = £240 and £240 − £200 = £40 saved annually. Remove the repeated workflow
cards, the demo CTA and assertions that all platform functionality is included.
Use a simple **Ask about pricing** link to Contact and **Explore features** for
product details. In this review only, show marked questions about licence scope
and Health inclusion; resolve them before replacing those questions with final
customer-facing wording.

Contact removes demo/walkthrough language from metadata, page copy and topics.
The proposed enquiry topics are **Pricing & billing** and **General question**.
Replace the fictional email with **Verified email to be added**, without inventing
an address or creating a mailto link. Use a **Prepare draft** button and explain
that the form does not send an enquiry. Preserve the existing draft, copy, edit,
validation, copy-failure fallback and clearing of stale previews by loading the
unchanged `scripts/contact.js`. Do not configure message delivery in this pass.

Decisions needed before implementation:

1. Whether the price covers a person, team or organisation; any user/bird/site
   limits.
2. Whether Health is included in both billing options or separately priced; the
   wording/amount for any separate charge.
3. VAT treatment and confirmed renewal/cancellation terms; support/setup scope
   before making any inclusion promises.
4. The verified BioSight email address to publish.
5. Whether the implemented Contact page remains draft-only at launch. A real
   sending route requires a separate implementation decision; none is implied by
   reviewing the preview.

Preview checks: both pages fit 320, 390, 700, 768, 1000 and 1440px in all six
palettes. Verified pricing arithmetic, the keyboard Pricing → Contact link,
pricing/general topics, draft generation/focus, clipboard copying, editing,
copy-failure fallback and stale-draft clearing. No submission requests or
JavaScript errors occurred. Live page/style/script hashes are unchanged.

## Pricing/Contact finalisation: awaiting actual commercial details

The finalisation request authorises applying the previews, but all six supplied
values are still bracketed placeholders, not confirmed facts:

- Licence coverage: `[individual, team or organisation]`.
- Limits: `[confirmed limits]`.
- Health: `[included, separate or quoted on enquiry]`.
- VAT: `[confirmed wording]`.
- Renewal/cancellation/support: `[confirmed details]`.
- Email: `[monitored BioSight address]`.

The repository contains only the explicitly fictional `hello@biosight.example`,
not a verified public BioSight address. Do not create an email link to that
placeholder, assume unlimited usage, choose Health inclusion or invent VAT,
renewal, cancellation or support terms.

Once the values are supplied, apply £20/month and £200/year with the £40 annual
saving against twelve monthly payments, put the confirmed scope and Health
availability beside the prices, retain Features for product detail, and link
**Ask about pricing** to Contact.

The contact decision is now explicit: once a monitored public email is confirmed,
use the short pricing/general-enquiry introduction, visible address and an
**Email BioSight** mailto link. Remove the draft form and its `contact.js` script
reference from the live Contact page. Check remaining references before deleting
any shared file: the historical interactive Contact preview still uses that
script. No email is to be sent by the assistant as part of link verification.

Update the Privacy contact section in the same change to describe email contact
through the visitor's email application rather than local form drafts or
clipboard copying. Do not invent an email processor, retention period or data
handling policy. Until the actual email is confirmed, keep the current draft
form and the matching Privacy explanation.

Final verification after implementation: desktop/mobile wrapping in all six
themes, visible focus, Pricing → Contact navigation, identical visible email and
mailto recipient, no obsolete form script on Contact, and accurate Privacy copy.
No live page changes have been made in response to the placeholder-only details.

## Pricing/Contact: applied locally with blanks by owner instruction

The owners asked to leave blank spaces for now and supply the details later.
Applied the preview layouts locally, replacing the review questions with five
labelled blanks directly beneath the prices: licence coverage, user/bird/site
limits, Health, VAT and renewal/cancellation/support. These are intentionally
empty, with screen-reader text indicating that the details are to be confirmed;
no inclusions, limits, tax wording or terms have been invented.

Pricing retains £20/month, £200/year, the £40 saving against twelve £20 payments,
**Explore features**, and **Ask about pricing** linking to the live Contact form.
Contact now uses the concise pricing/general-enquiry copy and two topics, with a
labelled blank email space. Removed the fictional email and demo wording.

Because a monitored email is still unconfirmed, the draft form and its existing
`contact.js` reference remain. No **Email BioSight** link has been created with a
missing or fictional recipient. The script remains unchanged. Update the email
space and remove the form/script reference once the real address is supplied,
then add the verified mailto link.

Privacy now describes the actual draft/clipboard behaviour using the current
**Copy draft** label, states that a public email has not been added, and no longer
mentions the fictional address. Its update date is 7 November 2026. Email-only
Privacy wording must wait until email contact is actually enabled.

Checked both pages at six widths in all six themes, prices/saving arithmetic,
labelled blank fields, Pricing → Contact by keyboard, no bogus mailto link,
retained draft/copy/edit behaviour and matching Privacy copy. No submission
requests or JavaScript errors were observed. Commercial terms and monitored
email remain outstanding; the pages are local work in progress until supplied.


## Tutorials: approved six-card library applied locally

Applied the approved preview's task-based titles and one-sentence learning
summaries to the live `html/tutorials.html`, with the styling in
`css/tutorials.css`. Kept the current shared navigation rather than copying the
older preview's retired Solutions links. All six themes are retained.

Each of the six cards has **Coming soon** and a non-interactive cover, with no
play icon, active video control or empty player. The publication template is
inert: populate it only when a real recording, verified duration, captions and
transcript are available. Give the player an accessible label and preserve the
card's permanent ID. Hosting remains undecided.

Home is unchanged: **Explore BioSight** → `features.html` and **View upcoming
tutorials** → `tutorials.html#upcoming-tutorials`. The latter target now supports
keyboard focus. When the first real recording is playable, change the Home main
button to **Watch a tutorial** → that published card's section, and its secondary
link to **Explore features** → `features.html`. Do not switch early or link to an
unuploaded recording. Feature **Getting started with BioSight** at the top once
that recording is ready, moving its card rather than duplicating it.

Verification: all six cards, labels and summaries match the approved preview;
no inactive players or demo/walkthrough CTAs; no retired Solutions navigation.
Checked wrapping at 320, 390, 700, 768, 1000 and 1440px in all six themes. Checked
Home → Tutorials using the keyboard on desktop and mobile, including section
focus, mobile menu tab order/Escape restoration and keyboard theme selection.
Home's file hash is unchanged; no JavaScript errors were observed.

## Getting started recording: awaiting media assets

The owners requested publication of Getting started with accessible playback,
actual duration, supplied captions and supplied transcript. No recording,
caption file or transcript was found in the BioSight workspace for this request;
file locations or attachments are required before publication and playback tests.

Do not fabricate a video source, duration, captions or transcript. Keep all six
cards marked Coming soon and keep Home's current Explore BioSight / View upcoming
tutorials actions until the actual recording plays successfully. Then feature
`#getting-started`, retain Coming soon on the other five cards, and change Home
to Watch a tutorial → `tutorials.html#getting-started`, with Explore features as
its secondary link. Test desktop/mobile playback, captions, transcript, keyboard
controls and the direct Home link using the real supplied assets.
