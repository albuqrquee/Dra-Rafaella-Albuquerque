import { buildWhatsappUrl, CLINIC_DATA } from '../data/clinicData';
import { InstagramIcon, MagneticWrapper, WhatsAppIcon } from './ClinicUI';

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      <MagneticWrapper strength={3}>
        <a
          href={CLINIC_DATA.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${CLINIC_DATA.contact.instagramHandle}`}
          title={`Instagram ${CLINIC_DATA.contact.instagramHandle}`}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8C6D4F]/25 bg-white/95 text-[#7D6044] shadow-[0_10px_25px_-8px_rgba(44,36,30,0.22)] backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#7D6044] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6044]"
        >
          <InstagramIcon className="h-5 w-5" />
        </a>
      </MagneticWrapper>

      <MagneticWrapper strength={4}>
        <a
          href={buildWhatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contato pelo WhatsApp"
          title="Agendar pelo WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-8px_rgba(37,211,102,0.5)] transition-all duration-200 hover:bg-[#1EB858] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </MagneticWrapper>
    </div>
  );
}
