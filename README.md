# Undefine — Landing Page + Auth Flow

A pixel-matched React + Tailwind CSS rebuild of the "Undefine" business landing page design, complete with a full authentication flow.

## Stack
- React 19 + Vite
- Tailwind CSS v4
- React Router v7 (client-side routing)
- Framer Motion (page transitions, scroll reveals, micro-interactions)
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Pages

| Route | Description |
|---|---|
| `/` | Landing page — Hero, Trusted By, Features, Path to Success, Testimonials, How it Works, CTA, Footer |
| `/login` | Log in form |
| `/signup` | Sign up form |
| `/forgot-password` | Request a password reset link |
| `/reset-password` | Set a new password |

Auth pages intentionally have **no side banner/image** — clean centered cards only, per the design brief. The landing page's hero "Get Started" button and CTA "Schedule a Meeting" button route to `/signup`; every auth page links back to the landing page via the logo/"Back to home", and cross-links to the other auth pages (Login <-> Sign Up <-> Forgot Password <-> Reset Password).

## Structure

```
src/
  assets/            # logo + provided photography
  components/
    sections/        # landing page sections (Hero, Features, etc.)
    Navbar.jsx, Footer.jsx
    Reveal.jsx         # scroll-triggered fade/slide-up wrapper
    PageTransition.jsx
    AuthLayout.jsx, AuthInput.jsx, AuthButton.jsx
    Avatar.jsx          # generated initials avatars (no source images provided)
    SocialIcons.jsx
  pages/
    Landing.jsx, Login.jsx, SignUp.jsx, ForgotPassword.jsx, ResetPassword.jsx
  App.jsx, main.jsx, index.css
```

## Notes
- Fully responsive from mobile (375px) through desktop, with a slide-in mobile nav drawer.
- Company "trusted by" logos and customer avatars were not provided as image assets, so they're rendered as styled text/generated initials to preserve the layout without fabricating brand marks.
- Forms are UI-only (simulated submit + navigation) — wire up to your backend/auth provider of choice.
