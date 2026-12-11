# Plan My Admission Website: Design

The site follows direction A, signed off on 11 November 2026. Its 22 pages, structure and copy are final; the source of truth is the direction A canvas (https://claude.ai/artifact/M4DG77S924xCTsCSc2dNVV). Port it as designed; do not restructure or rewrite it without sign-off.

**Current state:** `src/styles/tokens.css` and the fonts in `src/app/(frontend)/layout.tsx` are still the values inherited from the base this repo was cut from (navy and blue, Inter and Montserrat). Replacing them with the values below is the first design ticket.

## Colour

| Role                                   | Value     |
| -------------------------------------- | --------- |
| Actions (buttons, primary links in UI) | `#D6006A` |
| Links in text                          | `#C2005E` |
| Ink (text)                             | `#15121C` |
| Wash (soft section background)         | `#FFF0EC` |
| Page                                   | white     |

Pink on white. Never drift back to a cream background or a serif look.

## Type

- Headings: Anek Latin.
- Body: Mukta.
- Both have matching Devanagari, for any Hindi or Marathi pages.

## Layout and content

- The AI assistant input is the hero of the home page.
- Every AI output is labelled as AI and reviewed by a named counsellor.

## Copy

- Plain counsellor speech, in Indian English: lakh, CGPA, Class 12.
- No slogans. Avoid "honest", "seamless", journey, dream, unlock and empower.
- No em dashes. Use a full stop, comma, colon or brackets. Number and date ranges use an unspaced en dash (₹30–50 L, Sep–Nov); times use "to" (9 am to 6 pm).

## Motion

Subtle and purposeful. Animate `transform` and `opacity` only, never cause layout shift, and respect `prefers-reduced-motion`. All motion goes through `components/motion/`.
