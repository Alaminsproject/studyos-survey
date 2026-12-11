# StudyOS — Simple Introduction & Student Survey

A clean, single-page website introducing **StudyOS** in simple Bangla and collecting student survey responses delivered directly to `studyosbd@gmail.com` via Netlify Functions and Gmail SMTP.

- **StudyOS App**: [https://studyosbd.netlify.app](https://studyosbd.netlify.app)
- **Survey Recipient**: `studyosbd@gmail.com`

---

## How to Configure Gmail App Password

Do **not** use your regular Gmail password. Always create a Gmail App Password:

1. Sign in to the Google Account (`studyosbd@gmail.com` or your sender Gmail).
2. Go to **Google Account → Security**.
3. Turn on **2-Step Verification** if it is not already enabled.
4. Search for **App passwords** inside Security settings.
5. Create a new app password (name it e.g. `StudyOS Netlify`) and copy the 16-character password.

---

## How to Deploy on Netlify

1. Download this project and push it to a **new GitHub repository** (separate from your main StudyOS repository).
2. Log in to [Netlify](https://app.netlify.com) and click **Add new site → Import an existing project**.
3. Select your new GitHub repository. Netlify will read `netlify.toml` automatically:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Functions directory**: `netlify/functions`
4. Open **Site configuration → Environment variables** and add these 4 variables:

| Variable | Value |
| :--- | :--- |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | `studyosbd@gmail.com` |
| `SMTP_PASS` | Your 16-character Gmail App Password |

5. Trigger a deploy. Survey submissions will now email `studyosbd@gmail.com` with subject `New StudyOS Survey Response`.
