/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { CustomCursor, usePrefersReducedMotion } from './components/ClinicUI';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SpecialtySection } from './components/SpecialtySection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { INITIAL_GOOGLE_REVIEWS, type PatientReview } from './data/clinicData';

gsap.registerPlugin(ScrollTrigger);

const SITE_REVIEWS_STORAGE_KEY = 'dra_rafaella_site_reviews_v1';

export default function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [locationTab, setLocationTab] = useState<'endereco' | 'fotos' | 'horarios'>('endereco');
  const [reviewsTab, setReviewsTab] = useState<'depoimentos' | 'avaliar'>('depoimentos');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [siteReviews, setSiteReviews] = useState<PatientReview[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem(SITE_REVIEWS_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (prefersReduced) return;
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('section[data-bg]').forEach((section) => {
        const bg = section.getAttribute('data-bg');
        if (!bg) return;
        ScrollTrigger.create({
          trigger: section,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => {
            gsap.to(root, {
              backgroundColor: bg,
              duration: 0.45,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          },
          onEnterBack: () => {
            gsap.to(root, {
              backgroundColor: bg,
              duration: 0.45,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const allReviews = useMemo(
    () => [...siteReviews, ...INITIAL_GOOGLE_REVIEWS],
    [siteReviews]
  );

  const { averageRating, totalReviewsLabel } = useMemo(() => {
    const baseGoogleCount = 120;
    const baseGoogleSum = baseGoogleCount * 5;
    const siteSum = siteReviews.reduce((acc, item) => acc + item.rating, 0);
    const totalCount = baseGoogleCount + siteReviews.length;
    const avg = (baseGoogleSum + siteSum) / totalCount;

    return {
      averageRating: avg.toFixed(1),
      totalReviewsLabel:
        siteReviews.length > 0
          ? `120+ avaliações no Google · ${siteReviews.length} ${
              siteReviews.length === 1 ? 'avaliação no site' : 'avaliações no site'
            }`
          : '120+ avaliações no Google',
    };
  }, [siteReviews]);

  const handleAddReview = (newReview: Omit<PatientReview, 'id' | 'dateLabel' | 'source'>) => {
    const entry: PatientReview = {
      ...newReview,
      id: `site-${Date.now()}`,
      dateLabel: 'Avaliação no site',
      source: 'Site',
    };

    setSiteReviews((prev) => {
      const next = [entry, ...prev];
      try {
        window.localStorage.setItem(SITE_REVIEWS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#2C241E]">
      <CustomCursor />
      <Header onSelectLocationTab={() => setLocationTab('endereco')} />
      <main>
        <HeroSection averageRating={averageRating} totalReviewsLabel={totalReviewsLabel} />
        <SpecialtySection onJumpToLocation={() => setLocationTab('fotos')} />
        <TreatmentsSection onSelectServiceForBooking={(title) => setPreselectedService(title)} />
        <AboutSection />
        <ReviewsSection
          activeTab={reviewsTab}
          onTabChange={setReviewsTab}
          reviews={allReviews}
          averageRating={averageRating}
          totalReviewsLabel={totalReviewsLabel}
          onAddReview={handleAddReview}
        />
        <BookingSection
          preselectedService={preselectedService}
          averageRating={averageRating}
          totalReviewsLabel={totalReviewsLabel}
          onJumpToRateTab={() => setReviewsTab('avaliar')}
        />
        <LocationSection activeTab={locationTab} onTabChange={setLocationTab} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
