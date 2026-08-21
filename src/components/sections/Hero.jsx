import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import heroMan from '../../assets/hero-man.png'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#f7f7f6]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center px-6 pb-0 pt-10 lg:grid-cols-2 lg:px-10 lg:pt-16">
        <div className="relative z-10 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm font-medium tracking-wide text-ink/70"
          >
            BUILD YOUR PLAN
          </motion.p>

          <h1 className="mt-4 font-heading text-[2.6rem] font-bold leading-[1.1] text-ink sm:text-5xl lg:text-[3.2rem]">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="block"
            >
              <span className="highlight-underline">Everything</span> you
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="block"
            >
              need to run your
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="block"
            >
              online business
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-ink/50 lg:mx-0"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Imperdiet tempus felis vitae sit est quisque.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-8 flex items-center justify-center gap-5 lg:justify-start"
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/signup"
                className="inline-block rounded-full bg-brand px-7 py-4 text-sm font-medium text-white shadow-md shadow-brand/30 transition-colors hover:bg-brand-dark"
              >
                Get Started <span className="opacity-90">- For Free</span>
              </Link>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 text-sm font-medium text-ink/80"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm">
                <Play size={16} className="ml-0.5 fill-ink/70 text-ink/70" />
              </span>
              Watch Demo
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 flex justify-center lg:mt-0 lg:justify-end"
        >
          <img
            src={heroMan}
            alt="Confident business consultant"
            className="h-auto w-[280px] object-contain sm:w-[360px] lg:w-[430px]"
          />
        </motion.div>
      </div>
    </section>
  )
}
