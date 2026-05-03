# VikaDental

A simple dental health reminder webpage tailored for Kazakhstan and Central Asia. Static Jekyll site that runs on GitHub Pages with zero backend.

**How reminders work:** instead of sending email or push notifications (which would need a server), the site builds a `.ics` calendar file in the user's browser. The user downloads it and imports it into Google Calendar, Apple Calendar, Outlook, or Yandex Calendar — and the calendar app delivers the recurring notifications. Optional email signup uses [Formspree](https://formspree.io) and is fully optional.

Three languages: Russian (default), Kazakh, English.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. In the repo, go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch** → `main` / `(root)`.
4. Wait ~1 minute. Your site will be at `https://<your-username>.github.io/<repo-name>/`.

If you use a custom domain, add a `CNAME` file with the domain name and configure DNS.

## Optional: enable the email subscription form

The default `index.html` has a placeholder Formspree endpoint:

```html
<form ... action="https://formspree.io/f/REPLACE_ME" method="POST">
```

To make it work:

1. Sign up at [formspree.io](https://formspree.io) (free tier: 50 submissions/month).
2. Create a new form, copy your endpoint URL.
3. Replace `REPLACE_ME` in `index.html` with your form ID.

If you don't want email signup at all, remove the `<section id="email">` block from `index.html`.

## Local development

```bash
bundle install
bundle exec jekyll serve
```

Site appears at `http://localhost:4000`.

## Customization

- **Translations:** edit the `translations` object in `assets/js/app.js`. Russian is taken from the rendered HTML; Kazakh and English live in the JS dictionary.
- **Tips:** edit the `<article class="tip">` blocks in `index.html`.
- **Colors:** edit the CSS variables at the top of `assets/css/style.css`.
- **Reminders:** add or remove rows inside `<fieldset class="reminder-list">` and update the matching `if (data.get(...))` block in `app.js`.

## Privacy

Nothing leaves the user's browser unless they actively submit the email form. The calendar generator is fully client-side. There is no analytics, no tracking, no cookies — only an optional `localStorage` entry remembering the user's language choice.
