import Reveal from '../Reveal.jsx'
import logoIntrax from '../../assets/logo-intrax.png'
import logoPuma from '../../assets/logo-puma.png'
import logoRotary from '../../assets/logo-rotary.png'
import logoSlack from '../../assets/logo-slack.png'
import logoHubspot from '../../assets/logo-hubspot.png'

const brands = [
  { name: 'Intrax', src: logoIntrax },
  { name: 'Puma', src: logoPuma },
  { name: 'Rotary', src: logoRotary },
  { name: 'Slack', src: logoSlack },
  { name: 'HubSpot', src: logoHubspot },
]

export default function TrustedBy() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 lg:flex-row lg:justify-between lg:px-10">
        <Reveal className="text-center text-lg font-semibold leading-snug text-ink lg:text-left">
          Trusted by companies
          <br />
          all over the world
        </Reveal>

        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 lg:justify-end">
          {brands.map((brand, i) => (
            <Reveal key={brand.name} delay={i * 0.08}>
              <img
                src={brand.src}
                alt={brand.name}
                className="h-8 w-auto object-contain opacity-70 transition-opacity hover:opacity-100"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
