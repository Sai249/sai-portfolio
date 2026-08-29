# Sai Jagannath Tripathy Portfolio

A responsive React + Tailwind CSS portfolio with editable CV content, project detail modals, scroll reveals, and an EmailJS-ready contact form.

## Run locally

1. Install Node.js 18 or later.
2. In this folder, run `npm install`.
3. Copy `.env.example` to `.env` and add EmailJS keys if you want the form to send mail.
4. Run `npm run dev`, then open the local URL Vite prints.

## Update the CV / portfolio

All display content is loaded at runtime from [public/data/portfolio.json](./public/data/portfolio.json). Update the name, social links, skills, experience, or projects there - no React code change is needed.

The contact form expects EmailJS template fields called `from_name`, `reply_to`, and `message`. Create a free EmailJS service and template, then set these three values in `.env`:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Vite only exposes variables that begin with `VITE_`; do not commit `.env`.

## Deploy to Vercel (free tier)

1. Put this project in a GitHub repository and push it.
2. Sign in at [Vercel](https://vercel.com/) with GitHub, choose **Add New → Project**, then import the repository.
3. Vercel detects Vite automatically. Keep the build command as `npm run build` and the output directory as `dist`.
4. Under **Environment Variables**, add the three `VITE_EMAILJS_*` values from your local `.env`.
5. Click **Deploy**. Each future push to the production branch creates a fresh deployment.

Before publishing, update the `linkedin`, `github`, and contact details in `public/data/portfolio.json` if they change.
