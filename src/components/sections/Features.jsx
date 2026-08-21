import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import iconCopy from '../../assets/feature-icon-copy.png'
import iconTailwind from '../../assets/feature-icon-tailwind.png'
import avatar01 from '../../assets/avatar-01.png'
import avatar02 from '../../assets/avatar-02.png'
import avatar03 from '../../assets/avatar-03.png'
import avatar04 from '../../assets/avatar-04.png'
import avatar04b from '../../assets/avatar-04b.png'
import avatar05 from '../../assets/avatar-05.png'

const customers = [
  { name: 'Darlene Robertson', amount: '£105,483', avatar: avatar01 },
  { name: 'Jane Cooper', amount: '£16,788', avatar: avatar02 },
  { name: 'Ronald Richards', amount: null, avatar: avatar03 },
  { name: 'Esther Howard', amount: null, avatar: avatar04 },
  { name: 'Cody Fisher', amount: null, avatar: avatar04b },
  { name: 'Theresa Webb', amount: '£1,004', avatar: avatar05 },
]

const features = [
  {
    image: iconCopy,
    title: 'Simply Copy & Paste',
    desc: 'Many desktop publishing packages and web page editors now use for them.',
  },
  {
    icon: Sparkles,
    iconBg: 'bg-[#d7f3e0]',
    iconColor: 'text-[#2fa360]',
    title: 'Easy to Customize',
    desc: 'Many desktop publishing packages and web page editors now use for them.',
  },
  {
    image: iconTailwind,
    title: 'Made with TailwindCSS',
    desc: 'Many desktop publishing packages and web page editors now use for them.',
  },
]

export default function Features() {
  return (
    <section id="features" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-wide text-ink/60">WHAT IT DOES</p>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">
            <span className="highlight-underline">Supercharge</span> your online
            <br className="hidden sm:block" /> business development
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Top Customers card */}
          <Reveal className="relative mx-auto w-full max-w-md">
            <div className="rounded-2xl bg-white p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]">
              <h3 className="text-lg font-semibold text-ink">Top Customers</h3>
              <ul className="mt-4 divide-y divide-ink/5">
                {customers.map((c) => (
                  <li key={c.name} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={c.avatar}
                        alt={c.name}
                        className="h-9 w-9 shrink-0 rounded-full object-cover"
                      />
                      <span className="text-[15px] text-ink/90">{c.name}</span>
                    </div>
                    {c.amount && (
                      <span className="text-sm text-ink/50">{c.amount}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20, x: 20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-6 right-[-8%] w-56 rounded-2xl bg-white p-5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.2)] sm:right-[-12%]"
            >
              <p className="text-sm text-ink/50">Total Invoice</p>
              <div className="mt-1 flex items-end justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-ink">520</span>
                  <span className="text-xs font-medium text-emerald-500">+12%</span>
                </div>
                <div className="flex items-end gap-1">
                  {[14, 22, 18, 26].map((h, i) => (
                    <motion.span
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: h }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                      className={`w-2 rounded-full ${i === 3 ? 'bg-amber-300' : 'bg-ink/10'}`}
                      style={{ height: h }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </Reveal>

          {/* Feature list */}
          <div className="flex flex-col gap-5">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-start gap-5 rounded-2xl bg-white p-6 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)]"
                >
                  {f.image ? (
                    <img src={f.image} alt="" className="h-12 w-12 shrink-0" />
                  ) : (
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${f.iconBg}`}>
                      <f.icon size={20} className={f.iconColor} />
                    </span>
                  )}
                  <div>
                    <h4 className="text-lg font-semibold text-ink">{f.title}</h4>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink/50">{f.desc}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
