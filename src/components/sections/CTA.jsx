import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Reveal from '../Reveal.jsx'

export default function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-[#f7f7f6] px-8 py-14 sm:px-14">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="text-center lg:text-left">
              <h2 className="font-heading text-2xl font-bold leading-tight text-ink sm:text-3xl">
                Start your <span className="highlight-underline">business journey</span>
                <br className="hidden sm:block" /> better with our consulting
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ink/50 lg:mx-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Imperdiet tempus felis vitae sit est quisque.
              </p>
            </div>

            <div className="flex items-center gap-6">
              <svg className="hidden sm:block" width="90" height="40" viewBox="0 0 90 40" fill="none">
                <path
                  d="M2 8 C 30 -4, 40 40, 70 20 S 84 10, 88 14"
                  stroke="#c9c7c4"
                  strokeWidth="2"
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                />
                <path d="M80 10 L88 14 L82 22" stroke="#c9c7c4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>

              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/signup"
                  className="inline-block whitespace-nowrap rounded-full bg-brand px-7 py-4 text-sm font-medium text-white shadow-md shadow-brand/30 transition-colors hover:bg-brand-dark"
                >
                  Schedule a Meeting
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
