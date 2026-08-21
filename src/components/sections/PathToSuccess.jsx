import { Clock, BadgeDollarSign, Headphones } from 'lucide-react'
import Reveal from '../Reveal.jsx'

const items = [
  {
    icon: Clock,
    iconBg: 'bg-[#dbeeff]',
    iconColor: 'text-[#2f8fd6]',
    title: 'Accelerate Time Management',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer dolor, commodo. Amet, aliquam condimentum.',
  },
  {
    icon: BadgeDollarSign,
    iconBg: 'bg-[#fdedd3]',
    iconColor: 'text-[#e0a72e]',
    title: 'Improve Security',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer dolor, commodo. Amet, aliquam condimentum.',
  },
  {
    icon: Headphones,
    iconBg: 'bg-[#dcf3e3]',
    iconColor: 'text-[#2fa360]',
    title: 'Rise Capital Online',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer dolor, commodo. Amet, aliquam condimentum.',
  },
]

export default function PathToSuccess() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-wide text-ink/60">YOUR PATH TO SUCCESS</p>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Start building the <span className="highlight-underline">products</span>
            <br className="hidden sm:block" /> your customers want
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-ink/50">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Imperdiet tempus felis vitae sit est quisque.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.12} className="text-center">
              <span className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${item.iconBg}`}>
                <item.icon size={26} className={item.iconColor} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-ink/50">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
