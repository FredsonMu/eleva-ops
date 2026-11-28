## What changed
The free guides are now one "resource library" with a shared, mobile-first template.

- **`/gestao-juridica-digital` and `/guia-ia-advogados`** use `components/guides/GuidePage`: breadcrumb and tags → hero (cover on a navy panel) → outcomes → existing guide content, restyled → author → "Por dentro do guia" (swipe carousel) → form → LegalOps bridge card.
- **Form** (`GuideForm`): Nome, Email and Função required; office and phone optional. Inline errors keep the values; success state on the same page with "Descarregar agora".
- **Sticky bar** on phones: appears after the hero button; hidden at the form, after success, and while the cookie banner is open.
- **`/guides`**: library with category chips and a card grid, driven by `lib/guide-pages.ts` (new guide = one entry there, plus its PDF in `lib/guide.ts` and a page file).
- **Backend**: `role` is validated and stored (leads sheet, team email, waitlist contact); phone is optional; delivery emails greet by first name. There is no database or migration: leads go to the Google Sheet (it already has a "Função" column in the Apps Script doc) and Resend. Meta `Lead` event and consent logic are unchanged.
- **Scope**: no changes to header, footer, home, `/legalops`, cookie banner, pixel, consent or other pages. No existing rule in `globals.css` changed (the file is not in the diff). Old guide-only components were removed.

## Typography (follow-up request)
The three guide pages use **DM Sans with the type scale measured on factorialhr.pt/ebooks** (sizes, weights, line heights, letter spacing; see `components/guides/type.ts`). It is scoped by `GuideFont`, so the navbar and footer use it on these three pages only; every other page keeps Inter. This replaces the earlier "existing fonts, 17 px body" rule: body is now 16/24.

## QA (production build against a local fake Resend + sheet; nothing left the machine)
- `npm run build`, type check, ESLint on changed files, 19/19 tests: pass.
- Test lead on both forms: saved with Função and empty phone; PDF email sent; team email sent; "Descarregar agora" returns the PDF (200).
- Honeypot: HTTP 400, nothing stored or sent.
- 375 / 390 / 430 px: no horizontal scroll; eyebrow, H1, cover and button are all in the first screen (without the cookie banner). 1280 px and dark mode checked.
- Form: 16 px text, 48 px fields, 52 px button, checkbox rows ≥ 44 px.

### Lighthouse mobile (local, simulated throttling, 3 runs)
| Page | Performance | Accessibility | LCP | CLS |
|---|---|---|---|---|
| Gestão Jurídica | 95 | 96 | **2.8–2.9 s** | 0 |
| IA para advogados | 95–98 | 96 | 1.3–2.8 s | 0 |

- **LCP target (< 2.5 s) is not reliably met** in the simulation (observed LCP without throttling: 0.2–0.4 s). Please re-measure on the Vercel preview. The cover is preloaded and about 5 KB.
- The only accessibility failure left is the footer's "© 2026" contrast (shared footer, out of scope).

## Cookie banner (behaviour unchanged)
At 390×844 it is 145 px tall, **17% of the screen**. On the Gestão page, on a first visit, **it covers the hero button**; on the IA page it does not.
Proposal (not implemented): on phones, one line of text ("Cookies da Meta para medir anúncios. Saber mais") with the two buttons side by side, about 96 px.

## Decisions
- The subtitles are the exact copy requested, so on phones they take 3–5 lines instead of "max 2". I did not truncate them.
- The form button and the sticky bar are navy; links and accents are #3355FF (sky blue in dark mode).
- The IA **cover image and PDF pages still contain teal**: they are the published PDF artwork. The page itself no longer uses teal.
- IA previews were rendered from the PDF in the repo (pages 2, 5 and 6).
- The delivery email for the Gestão guide still says "manual" (email left as before); the page says "guia".
- The `/guides` closing "diagnóstico gratuito" panel stays (only the guide pages use the LegalOps card).

## Not tested / TODO
- **Real Instagram in-app browser: not tested.** I only ran the flow with an Instagram iOS user agent in Edge. Please check on a phone from an Instagram link, especially "Descarregar agora".
- A real send through Resend was not repeated for this branch.
- Author photo: used the existing `public/team/fredson.webp` (no TODO needed).
- `docs/pr-guides/` holds the screenshots for this PR; it can be deleted before merging.

## Screenshots
**First screen** (Gestão 375 / 390 / 430, IA 375 / 390 / 430)
<img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/gestao-first-375.jpg?raw=true" width="200"> <img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/gestao-first-390.jpg?raw=true" width="200"> <img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/gestao-first-430.jpg?raw=true" width="200">
<img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/ia-first-375.jpg?raw=true" width="200"> <img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/ia-first-390.jpg?raw=true" width="200"> <img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/ia-first-430.jpg?raw=true" width="200">

**Form, errors, success**
<img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/gestao-form-390.jpg?raw=true" width="200"> <img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/gestao-form-errors-390.jpg?raw=true" width="200"> <img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/gestao-success-390.jpg?raw=true" width="200">

**/guides** (375 / 390 / 430)
<img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/guides-375.jpg?raw=true" width="200"> <img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/guides-390.jpg?raw=true" width="200"> <img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/guides-430.jpg?raw=true" width="200">

**Dark mode and cookie banner**
<img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/gestao-dark-390.jpg?raw=true" width="200"> <img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/guides-dark-390.jpg?raw=true" width="200"> <img src="https://github.com/FredsonMu/eleva-ops/blob/guides-redesign/docs/pr-guides/gestao-cookie-390.jpg?raw=true" width="200">

Full pages (390 px and 1280 px) are in `docs/pr-guides/`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
