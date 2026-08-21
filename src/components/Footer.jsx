import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import Reveal from './Reveal.jsx'
import {
  TwitterIcon,
  FacebookIcon,
  InstagramIcon,
  GithubIcon,
} from './SocialIcons.jsx'

const links = ['About', 'Features', 'Blog', 'Portfolio']
const socials = [
  { icon: TwitterIcon, href: '#' },
  { icon: FacebookIcon, href: '#' },
  { icon: InstagramIcon, href: '#' },
  { icon: GithubIcon, href: '#' },
]

export default function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-6 pb-10 pt-14 lg:px-10">
      <Reveal className="flex flex-col items-center justify-between gap-8 md:flex-row">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Undefine" className="h-7 w-auto" />
        </Link>

        <ul className="flex flex-wrap items-center justify-center gap-8">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="text-[15px] text-ink/80 transition-colors hover:text-brand">
                {l}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          {socials.map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              className="text-ink transition-colors hover:text-brand"
              aria-label="social link"
            >
              <Icon size={19} />
            </a>
          ))}
        </div>
      </Reveal>

      <div className="my-8 h-px w-full bg-ink/10" />

      <div className="flex flex-col items-center justify-between gap-4 text-sm text-ink/50 md:flex-row">
        <p>&copy; Copyright 2022, All Rights Reserved</p>
        <div className="flex items-center gap-8">
          <a href="#privacy" className="hover:text-brand">Privacy Policy</a>
          <a href="#terms" className="hover:text-brand">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  )
}
