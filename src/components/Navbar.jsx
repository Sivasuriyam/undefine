import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Features', href: '#features', hasDropdown: true },
  { label: 'Blog', href: '#blog', hasDropdown: true },
  { label: 'Portfolio', href: '#portfolio' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 bg-[#f7f7f6]/90 backdrop-blur-sm"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Undefine" className="h-7 w-auto lg:h-8" />
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="flex items-center gap-1 text-[15px] text-ink/90 transition-colors hover:text-brand"
              >
                {link.label}
                {link.hasDropdown && <ChevronDown size={15} className="text-ink/60" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-brand px-6 py-3 text-sm font-medium text-white shadow-sm shadow-brand/30 transition-colors hover:bg-brand-dark"
          >
            Get a Quote
          </motion.a>
        </div>

        <button
          className="text-ink lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={26} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 h-full w-72 bg-white px-6 py-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-8 flex items-center justify-between">
                <img src={logo} alt="Undefine" className="h-7 w-auto" />
                <button onClick={() => setOpen(false)} aria-label="Close menu">
                  <X size={24} />
                </button>
              </div>
              <ul className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-1 text-base text-ink/90"
                    >
                      {link.label}
                      {link.hasDropdown && <ChevronDown size={15} className="text-ink/60" />}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-8 block rounded-full bg-brand px-6 py-3 text-center text-sm font-medium text-white"
              >
                Get a Quote
              </a>
              <div className="mt-6 flex flex-col gap-3 border-t border-ink/10 pt-6 text-sm">
                <Link to="/login" onClick={() => setOpen(false)} className="text-ink/80">
                  Log In
                </Link>
                <Link to="/signup" onClick={() => setOpen(false)} className="text-brand font-medium">
                  Sign Up
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
