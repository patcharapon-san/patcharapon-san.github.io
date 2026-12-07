# Contact form Worker

Receives the portfolio contact form and sends it to the owner's inbox through Resend.

```
Form on site ──POST JSON──▶ this Worker ──Resend API──▶ owner's inbox
```

## Sender and receiver

- The site runs on `patcharapon-san.github.io`. That domain can't be verified in Resend (no DNS access), so the Worker uses Resend's test sender `onboarding@resend.dev`.
- With the test sender, Resend delivers **only to the email of the Resend account**. `TO_EMAIL` must be that address.
- Each email has `reply_to` set to the visitor, so replying in the inbox answers the visitor directly.
- With the test sender, the Worker can't send a confirmation to the visitor. That needs a verified custom domain (set `FROM_EMAIL` later).

## Request

`POST /` with JSON:

| Field | Required | Notes |
|---|---|---|
| `name` | yes | max 100 chars |
| `email` | yes | visitor email, used as reply-to |
| `projectType` | yes | `consulting` · `build` · `audit-devops` · `other` |
| `message` | yes | 10–5000 chars |
| `timeline` | no | max 100 chars |
| `turnstileToken` | when Turnstile is on | from the Turnstile widget |
| `website` | no | hidden honeypot; must stay empty |

Responses: `200 {ok:true}` · `400 {error}` invalid input · `403` origin or bot check · `429` too many requests · `502` email send failed.

## Setup (owner)

```sh
cd workers/contact
npx wrangler login                       # opens Cloudflare sign-in
npx wrangler secret put RESEND_API_KEY   # paste the key when asked; never commit it
npx wrangler secret put TO_EMAIL         # the Resend account email
npx wrangler secret put TURNSTILE_SECRET # optional, enables the bot check
npx wrangler deploy                      # prints the Worker URL (*.workers.dev)
```

The printed URL goes into the site as `NEXT_PUBLIC_CONTACT_ENDPOINT`. It's public by design; the key stays in the Worker.

## Test

```sh
node --experimental-strip-types workers/contact/test.ts
```
