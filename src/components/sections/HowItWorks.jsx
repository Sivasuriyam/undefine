import { FileCheck, SlidersHorizontal, RefreshCw } from 'lucide-react'
import Reveal from '../Reveal.jsx'

const steps = [
  {
    icon: FileCheck,
    iconBg: 'bg-[#d7f3e0]',
    iconColor: 'text-[#2fa360]',
    title: 'Idea Validation',
  },
  {
    icon: SlidersHorizontal,
    iconBg: 'bg-[#f3ddf6]',
    iconColor: 'text-[#a447c9]',
  title: 'Business Strategy',
  },
  {
    icon: RefreshCw,
    iconBg: 'bg-[#d5f2f2]',
    iconColor: 'text-[#2bb0ae]',
    title: 'Implementation',
  },
]

const desc =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer dolor,'

function Connector({ delay = 0 }) {
  return (
    <svg
      className="hidden shrink-0 sm:block"
      width="90"
      height="28"
      viewBox="0 0 90 28"
      fill="none"
    >
      <path
        d="M2 20 C 25 2, 40 26, 60 10 S 85 4, 88 6"
        stroke="#d4d2cf"
        strokeWidth="2"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />
      <path d="M80 3 L88 6 L82 12" stroke="#d4d2cf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

export default function HowItWorks() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-wide text-ink/60">WORK PROCESS</p>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">
            How it <span className="highlight-underline">works</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-ink/50">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Imperdiet tempus felis vitae sit est quisque.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col items-center gap-12 sm:flex-row sm:items-start sm:justify-center sm:gap-0">
          {steps.map((step, i) => (
            <div key={step.title} className="flex items-start sm:items-center">
              <Reveal delay={i * 0.15} className="w-48 text-center sm:w-56">
                <span className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${step.iconBg}`}>
                  <step.icon size={28} className={step.iconColor} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-[15rem] text-[15px] leading-relaxed text-ink/50">{desc}</p>
              </Reveal>
              {i < steps.length - 1 && (
                <div className="mt-9 hidden sm:block">
                  <Connector delay={i * 0.2} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
