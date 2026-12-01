import { MapPin, Star } from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';
import { InstagramIcon } from './ClinicUI';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2C241E] py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/12 pb-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#8C6D4F]/70 bg-[#3D332B]">
              <img
                src={CLINIC_DATA.brand.logoPhoto}
                alt={CLINIC_DATA.brand.professionalName}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover scale-110"
              />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-white">
                {CLINIC_DATA.brand.professionalName}
              </p>
              <p className="mt-0.5 max-w-md text-xs sm:text-sm text-white/75">
                {CLINIC_DATA.brand.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CLINIC_DATA.contact.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>Avaliações no Google</span>
            </a>

            <a
              href={CLINIC_DATA.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <MapPin className="h-3.5 w-3.5 text-[#EFE7DC]" aria-hidden="true" />
              <span>Edifício Rossi · Google Maps</span>
            </a>

            <a
              href={CLINIC_DATA.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#EFE7DC]" />
              <span>{CLINIC_DATA.contact.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {year} {CLINIC_DATA.brand.professionalName}. Todos os direitos reservados.
          </p>
          <p>{CLINIC_DATA.location.fullAddress}</p>
        </div>
      </div>
    </footer>
  );
}
