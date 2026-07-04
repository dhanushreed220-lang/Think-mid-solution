# Think Med Solutions — Website

A fast, static website for **Think Med Solutions** (medical billing &
revenue cycle management). No build step, no framework — plain HTML/CSS/JS,
so it loads instantly and deploys anywhere for free.

- 📞 Phone: **10866 65627**
- ✉️ Email: **midsolution570@gmail.com**

## What's included

| Page | File |
|---|---|
| Home | `index.html` |
| Services | `services.html` |
| Specialties | `specialties.html` |
| Why Choose Us | `why-choose-us.html` |
| Resources (RCM assessment request) | `resources.html` |
| FAQs | `faq.html` |
| Contact | `contact.html` |
| **Book a Consultation** | `book.html` |
| Confirmation page | `thank-you.html` |

## How the booking emails work — zero setup, no accounts

Every form on this site (**Book a Consultation**, the **RCM Assessment**
request, and the **Contact** form) is already wired to
**[FormSubmit](https://formsubmit.co)** — a free form backend that requires
**no signup, no account, and no API key**. It's already configured with your
email address in the code, so it works the moment the site is live:

1. **You** get an email at `midsolution570@gmail.com` with everything the
   person entered — name, email, phone, and their message.
2. **They** automatically get a "thank you for reaching out" confirmation
   email at the address they typed in.
3. The visitor is then taken to a branded **Thank You** page on your own
   site (`thank-you.html`).

### One quick tap on every submission (required for the auto-reply to work)

FormSubmit only sends the automatic "thank you" email if their one-tap
human-check is switched on. After clicking **Book Consultation** / **Send
Message** / **Request Assessment**, the visitor briefly sees a simple "Confirm
you're not a robot" screen on FormSubmit's own page, taps a button, and is
immediately sent on to your Thank You page — this takes about 2 seconds and
happens automatically, no typing or puzzles involved. This is not a bug and
can't be skipped while keeping the automatic thank-you email — it's how
FormSubmit prevents bots from spamming random inboxes with fake "thank you"
emails.

### The other thing you must do (not an account — just one click, once)

To stop spammers from emailing random inboxes, FormSubmit also requires you to
**confirm you own `midsolution570@gmail.com`** the very first time a form is
ever submitted. This is unavoidable for *any* service that emails a real
inbox — it is not an account, sign-up, or password.

**After you deploy the site:**
1. Open the live site and submit the **Book a Consultation** form once
   yourself (any test details).
2. Check `midsolution570@gmail.com` for an email from FormSubmit titled
   something like *"Please Activate Email Form"* — open it and click the
   one confirmation link/button inside.
3. That's it. From then on, every form works automatically, forever — the
   only remaining step per visit is the 2-second human-check above.

## Deploying

### Option A — Vercel (recommended)

1. Push this folder to a new **GitHub repository**.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import
   the repository.
3. Framework preset: **Other** (it's a static site — no build command
   needed). Click **Deploy**.
4. Your site is live at `your-project.vercel.app`. Add a custom domain
   later from the Vercel dashboard if you'd like.
5. Do the one-time email confirmation step above.

### Option B — GitHub Pages

1. Push this folder to a GitHub repository.
2. Repo → **Settings → Pages** → Source: `main` branch, `/ (root)`.
3. Your site is live at `https://yourusername.github.io/repo-name/`.
4. Do the one-time email confirmation step above.

Both options are free and require no server maintenance.

## Editing content

- **Text & pages**: edit the `.html` files directly — content is plain
  HTML, no templating engine.
- **Colors / fonts / spacing**: all design tokens live at the top of
  `css/style.css` under `:root { ... }` (saffron + turquoise palette).
- **Contact details**: phone/email appear in the header, footer, and
  `contact.html` — search and replace to update everywhere. The form
  destination email is set in the `action="https://formsubmit.co/..."`
  attribute of each `<form>` in `book.html`, `resources.html`, and
  `contact.html` — change it there if you ever need a different inbox.
- **New FAQ items**: copy a `.faq-item` block in `faq.html`.

## Performance notes

- No JavaScript framework, no build step — pages are plain HTML/CSS with a
  small (~2KB) JS file, so they load fast on any connection.
- Only **2 web font families** are loaded (Fraunces for headings, Manrope
  for body text), each trimmed to just the 2–3 weights actually used on the
  page. Labels and numbers use the device's own built-in monospace font
  instead of a third web font, cutting an entire network round-trip.
  `preconnect` hints and `display=swap` keep fonts from blocking the page
  from showing.
- The sticky header uses a plain background instead of a blurred
  (`backdrop-filter`) one — blur is GPU-expensive and was causing lag on
  lower-end phones, especially while scrolling.
- Images are inline SVG (logo, icons, hero graphic) — no image requests,
  no layout shift.
- Forms use a real page submission (not AJAX) because FormSubmit's
  auto-reply "thank you" email only fires on a normal form POST — this is
  what guarantees the visitor actually gets their confirmation email.

## Local preview

No install needed. From this folder, run any static server, e.g.:

```bash
npx serve .
```

Then open the printed local URL in your browser. (Forms will still submit
to the live FormSubmit endpoint even when previewing locally.)
