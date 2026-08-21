import Reveal from '../Reveal.jsx'
import Avatar from '../Avatar.jsx'
import testimonialMan from '../../assets/testimonial-man.png'
import testimonialAvatar01 from '../../assets/testimonial-avatar-01.png'
import testimonialAvatar02 from '../../assets/testimonial-avatar-02.jpg'

const testimonials = [
  {
    quote: 'I will refer evreyone.',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer dolor.',
    name: 'Jerome Bell',
    role: 'Product Manager',
    avatar: testimonialAvatar01,
    align: 'lg:self-start',
  },
  {
    quote: 'It was great, i will appriciate that.',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer dolor.',
    name: 'Albert Flores',
    role: 'Mitsubishi',
    avatar: null,
    align: 'lg:self-center lg:ml-10',
  },
  {
    quote: 'You will done a great job keep it up.',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer dolor.',
    name: 'Annette Black',
    role: 'Louis Vuitton',
    avatar: testimonialAvatar02,
    align: 'lg:self-end',
  },
]

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#f7f7f6] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <div className="flex flex-col gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.15} y={30} className={`w-full max-w-md ${t.align}`}>
              <div className="rounded-2xl bg-white p-6 shadow-[0_15px_45px_-15px_rgba(0,0,0,0.12)]">
                <p className="text-lg font-semibold text-ink">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/50">{t.body}</p>
                <div className="mt-5 flex items-center gap-3">
                  {t.avatar ? (
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-10 w-10 shrink-0 rounded-xl object-cover"
                    />
                  ) : (
                    <Avatar name={t.name} size={40} className="rounded-xl" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-sm text-ink/40">{t.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={0.2}
          y={40}
          className="relative order-first flex justify-center lg:order-last lg:justify-end"
        >
          <img
            src={testimonialMan}
            alt="Satisfied client"
            className="h-auto w-[240px] object-contain sm:w-[300px] lg:w-[360px]"
          />
        </Reveal>
      </div>
    </section>
  )
}
