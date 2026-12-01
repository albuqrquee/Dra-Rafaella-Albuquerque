import { CalendarCheck } from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';
import { InstagramIcon, MagneticWrapper } from './ClinicUI';

export function AboutSection() {
  return (
    <section
      id="sobre"
      data-bg="#F7F3ED"
      className="relative overflow-hidden bg-[#F7F3ED] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div
              data-cursor="VER"
              className="relative mx-auto max-w-[420px] overflow-hidden rounded-[24px] border border-[#8C6D4F]/15 bg-white p-3 shadow-[0_20px_50px_-24px_rgba(44,36,30,0.18)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-[#EFE7DC]">
                <img
                  src={CLINIC_DATA.brand.heroPortraitPhoto}
                  alt="Dra. Rafaella Albuquerque — Cirurgiã-Dentista em Juiz de Fora"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-[#8C6D4F]/20 bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E543B]">
              {CLINIC_DATA.about.badge}
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#2C241E] sm:text-4xl">
              {CLINIC_DATA.about.name}
            </h2>

            <p className="mt-2 font-display text-base font-semibold text-[#8C6D4F] sm:text-lg">
              {CLINIC_DATA.about.role}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#5E5247]">
              {CLINIC_DATA.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#8C6D4F]/20 bg-white p-5 sm:p-6">
              <p className="font-display text-base sm:text-lg font-bold leading-snug text-[#2C241E]">
                “{CLINIC_DATA.about.closingQuote}”
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#8C6D4F]/18 py-6 sm:grid-cols-3">
              {CLINIC_DATA.about.metrics.map((metric, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-display text-xl font-extrabold text-[#7D6044] tabular-nums">
                    {metric.value}
                  </span>
                  <span className="mt-1 text-xs sm:text-sm font-medium text-[#2C241E]">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticWrapper strength={4}>
                <a
                  href="#agendamento"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7D6044] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#614932] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6044] focus-visible:ring-offset-2"
                >
                  <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{CLINIC_DATA.about.ctaLabel}</span>
                </a>
              </MagneticWrapper>

              <a
                href={CLINIC_DATA.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#8C6D4F]/30 bg-white px-5 py-3 text-sm font-semibold text-[#2C241E] transition-colors hover:border-[#7D6044] hover:text-[#7D6044]"
              >
                <InstagramIcon className="h-4 w-4 text-[#7D6044]" />
                <span>{CLINIC_DATA.contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
