# StudyOS Survey Website

A clean, minimal, single-page Bangla survey website for **StudyOS**, hosted on Vercel (`https://studyossurvey.vercel.app/`).

- **Main StudyOS App**: [https://studyosbd.netlify.app](https://studyosbd.netlify.app)
- **Survey Recipient**: `studyosbd@gmail.com`

## How Submission Works

- No database, backend API, or email API keys are required.
- When a student fills out the survey and clicks submit, the site validates the required fields (Name, Age/Guardian confirmation, and Consent), formats all answers clearly, and opens the user's email application (`mailto:studyosbd@gmail.com`) so they can send their response directly.
- A clipboard copy fallback is also provided in case a browser or device does not automatically launch a default email client.

## Local Development & Vercel Deployment

```bash
npm install
npm run dev
```

To deploy on Vercel, connect this repository and use the standard Vite preset (`npm run build`, output directory `dist`). No environment variables are needed.
