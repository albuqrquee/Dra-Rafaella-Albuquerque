import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  MessageSquareHeart,
  PenLine,
  Star,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { CLINIC_DATA, type PatientReview } from '../data/clinicData';
import { MagneticWrapper } from './ClinicUI';

const RATING_LABELS: Record<number, string> = {
  1: '1 estrela — Precisa melhorar',
  2: '2 estrelas — Regular',
  3: '3 estrelas — Bom',
  4: '4 estrelas — Muito bom',
  5: '5 estrelas — Excelente!',
};

interface ReviewsSectionProps {
  activeTab: 'depoimentos' | 'avaliar';
  onTabChange: (tab: 'depoimentos' | 'avaliar') => void;
  reviews: PatientReview[];
  averageRating: string;
  totalReviewsLabel: string;
  onAddReview: (review: Omit<PatientReview, 'id' | 'dateLabel' | 'source'>) => void;
}

export function ReviewsSection({
  activeTab,
  onTabChange,
  reviews,
  averageRating,
  totalReviewsLabel,
  onAddReview,
}: ReviewsSectionProps) {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [treatment, setTreatment] = useState<string>(
    CLINIC_DATA.treatments[0]?.title ?? 'Alinhadores invisíveis'
  );
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<{ author?: string; comment?: string; rating?: string }>({});
  const [submittedReview, setSubmittedReview] = useState<{
    author: string;
    rating: number;
    treatment: string;
    comment: string;
  } | null>(null);

  const displayedStars = hoverRating || rating;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { author?: string; comment?: string; rating?: string } = {};

    if (author.trim().length < 2) {
      nextErrors.author = 'Informe seu nome para publicar sua avaliação.';
    }
    if (rating < 1 || rating > 5) {
      nextErrors.rating = 'Selecione uma nota de 1 a 5 estrelas.';
    }
    if (comment.trim().length < 5) {
      nextErrors.comment = 'Escreva um breve depoimento sobre seu atendimento.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const clean = {
      author: author.trim(),
      rating,
      treatment,
      comment: comment.trim(),
    };

    onAddReview(clean);
    setSubmittedReview(clean);
    setAuthor('');
    setComment('');
    setRating(5);
  };

  return (
    <section
      id="avaliacoes"
      data-bg="#ffffff"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8C6D4F]/20 bg-[#F7F3ED] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E543B]">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>AVALIAÇÕES &amp; DEPOIMENTOS</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#2C241E] sm:text-4xl">
              O que os pacientes dizem sobre o{' '}
              <span className="text-[#8C6D4F]">atendimento</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6B5E53]">
              Confira a nota e os depoimentos no Google ou deixe sua avaliação diretamente pelo
              site.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Abas de avaliações e depoimentos"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#8C6D4F]/20 bg-[#F7F3ED] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'depoimentos'}
              onClick={() => onTabChange('depoimentos')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'depoimentos'
                  ? 'bg-[#7D6044] text-white shadow-sm'
                  : 'text-[#2C241E]/75 hover:text-[#7D6044]'
              }`}
            >
              <MessageSquareHeart className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Depoimentos &amp; Nota</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'avaliar'}
              onClick={() => {
                setSubmittedReview(null);
                onTabChange('avaliar');
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'avaliar'
                  ? 'bg-[#7D6044] text-white shadow-sm'
                  : 'text-[#2C241E]/75 hover:text-[#7D6044]'
              }`}
            >
              <PenLine className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Dar minha nota</span>
            </button>
          </div>
        </div>

        <div className="mt-10">
          {activeTab === 'depoimentos' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 items-center gap-6 rounded-[24px] border border-[#8C6D4F]/20 bg-[#F7F3ED] p-6 sm:p-8 lg:grid-cols-12">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 lg:col-span-7">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-extrabold text-[#2C241E] tabular-nums">
                      {averageRating}
                    </span>
                    <span className="text-base font-medium text-[#6B5E53]">/ 5.0</span>
                  </div>

                  <div className="space-y-1.5 border-[#8C6D4F]/20 sm:border-l sm:pl-5">
                    <div
                      className="flex items-center gap-1 text-amber-500"
                      aria-label={`Nota ${averageRating} de 5 estrelas`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="h-5 w-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm font-semibold text-[#2C241E]">{totalReviewsLabel}</p>
                    <p className="text-xs text-[#6B5E53]">
                      Avaliações verificadas no perfil do Google em Juiz de Fora e notas enviadas
                      pelo site.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
                  <MagneticWrapper strength={3}>
                    <a
                      href={CLINIC_DATA.contact.googleReviewsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7D6044] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#614932] whitespace-nowrap"
                    >
                      <span>Ver depoimentos no Google</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </MagneticWrapper>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedReview(null);
                      onTabChange('avaliar');
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8C6D4F]/30 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#2C241E] transition-colors hover:border-[#7D6044] hover:text-[#7D6044] whitespace-nowrap"
                  >
                    <PenLine className="h-3.5 w-3.5 shrink-0 text-[#7D6044]" aria-hidden="true" />
                    <span>Dar minha nota</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="flex flex-col justify-between rounded-[22px] border border-[#8C6D4F]/15 bg-[#F7F3ED] p-6 transition-colors hover:border-[#8C6D4F]/35 hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className="flex items-center gap-0.5 text-amber-500"
                          aria-label={`${review.rating} de 5 estrelas`}
                        >
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={`h-4 w-4 ${
                                idx < review.rating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-[#8C6D4F]/25'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs font-semibold text-[#7D6044] tabular-nums">
                          {review.rating.toFixed(1)}
                        </span>
                      </div>

                      <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#2C241E]">
                        “{review.comment}”
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#8C6D4F]/15 pt-4">
                      <span className="font-display text-sm font-bold text-[#2C241E]">
                        {review.author}
                      </span>
                      <div className="flex items-center gap-2 text-xs text-[#6B5E53]">
                        <span>{review.treatment}</span>
                        <span aria-hidden="true">·</span>
                        <span>{review.dateLabel}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'avaliar' && (
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="rounded-[26px] border border-[#8C6D4F]/20 bg-[#F7F3ED] p-6 sm:p-9 lg:col-span-7">
                {submittedReview ? (
                  <div className="space-y-6 rounded-2xl bg-white p-6 sm:p-8 shadow-sm">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#7D6044]/12 text-[#7D6044]">
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-extrabold text-[#2C241E]">
                          Obrigado pela sua avaliação, {submittedReview.author}!
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5E5247]">
                          Sua nota e seu depoimento já foram adicionados ao site. Se quiser, você
                          também pode publicar sua avaliação diretamente no Google.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#8C6D4F]/20 bg-[#F7F3ED] p-5 space-y-2">
                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`h-4 w-4 ${
                              idx < submittedReview.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-[#8C6D4F]/25'
                            }`}
                          />
                        ))}
                        <span className="ml-2 text-xs font-semibold text-[#7D6044] tabular-nums">
                          {submittedReview.rating}.0 / 5.0
                        </span>
                      </div>
                      <p className="text-sm text-[#2C241E]">“{submittedReview.comment}”</p>
                      <p className="text-xs text-[#6B5E53]">
                        {submittedReview.treatment} · Publicado agora
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onTabChange('depoimentos')}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7D6044] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#614932]"
                      >
                        <span>Ver todos os depoimentos</span>
                      </button>

                      <a
                        href={CLINIC_DATA.contact.googleReviewsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8C6D4F]/30 bg-white px-5 py-3 text-sm font-semibold text-[#2C241E] transition-colors hover:border-[#7D6044] hover:text-[#7D6044]"
                      >
                        <span>Avaliar também no Google</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmittedReview(null)}
                        className="inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-medium text-[#6B5E53] hover:text-[#2C241E]"
                      >
                        Enviar outra nota
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6 rounded-2xl bg-white p-6 sm:p-8 shadow-sm">
                    <div>
                      <span className="block text-sm font-semibold text-[#2C241E]">
                        Sua nota para o atendimento <span className="text-[#8C6D4F]">*</span>
                      </span>
                      <div className="mt-3 flex flex-wrap items-center gap-4">
                        <div
                          className="flex items-center gap-1.5"
                          role="radiogroup"
                          aria-label="Escolha sua nota de 1 a 5 estrelas"
                        >
                          {[1, 2, 3, 4, 5].map((starValue) => {
                            const active = starValue <= displayedStars;
                            return (
                              <button
                                key={starValue}
                                type="button"
                                role="radio"
                                aria-checked={rating === starValue}
                                aria-label={`${starValue} ${starValue === 1 ? 'estrela' : 'estrelas'}`}
                                onMouseEnter={() => setHoverRating(starValue)}
                                onMouseLeave={() => setHoverRating(0)}
                                onClick={() => {
                                  setRating(starValue);
                                  setErrors((prev) => ({ ...prev, rating: undefined }));
                                }}
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8C6D4F]/20 bg-[#F7F3ED]/60 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6044]"
                              >
                                <Star
                                  className={`h-6 w-6 transition-colors ${
                                    active
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-[#8C6D4F]/35'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-[#7D6044]">
                          {RATING_LABELS[displayedStars]}
                        </span>
                      </div>
                      {errors.rating && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.rating}</span>
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="review-author"
                          className="block text-sm font-semibold text-[#2C241E]"
                        >
                          Seu nome <span className="text-[#8C6D4F]">*</span>
                        </label>
                        <input
                          id="review-author"
                          type="text"
                          required
                          value={author}
                          onChange={(e) => {
                            setAuthor(e.target.value);
                            setErrors((prev) => ({ ...prev, author: undefined }));
                          }}
                          placeholder="Ex.: Ana Paula Silva"
                          className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-[#F7F3ED]/60 px-4 py-3 text-sm text-[#2C241E] placeholder:text-[#8C6D4F]/55 focus:border-[#7D6044] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                        />
                        {errors.author && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{errors.author}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="review-treatment"
                          className="block text-sm font-semibold text-[#2C241E]"
                        >
                          Tratamento realizado
                        </label>
                        <select
                          id="review-treatment"
                          value={treatment}
                          onChange={(e) => setTreatment(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-[#F7F3ED]/60 px-4 py-3 text-sm font-medium text-[#2C241E] focus:border-[#7D6044] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                        >
                          {CLINIC_DATA.treatments.map((item) => (
                            <option key={item.id} value={item.title}>
                              {item.title}
                            </option>
                          ))}
                          <option value="Avaliação / Consulta">Avaliação / Consulta</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="review-comment"
                        className="block text-sm font-semibold text-[#2C241E]"
                      >
                        Seu depoimento <span className="text-[#8C6D4F]">*</span>
                      </label>
                      <textarea
                        id="review-comment"
                        rows={4}
                        required
                        value={comment}
                        onChange={(e) => {
                          setComment(e.target.value);
                          setErrors((prev) => ({ ...prev, comment: undefined }));
                        }}
                        placeholder="Conte como foi sua experiência com a Dra. Rafaella no consultório..."
                        className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-[#F7F3ED]/60 px-4 py-3 text-sm text-[#2C241E] placeholder:text-[#8C6D4F]/55 focus:border-[#7D6044] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                      />
                      {errors.comment && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.comment}</span>
                        </p>
                      )}
                    </div>

                    <MagneticWrapper strength={4} className="w-full">
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7D6044] px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-md transition-colors hover:bg-[#614932] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6044] focus-visible:ring-offset-2"
                      >
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                        <span>Enviar minha avaliação</span>
                      </button>
                    </MagneticWrapper>
                  </form>
                )}
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-[24px] bg-[#7D6044] p-6 sm:p-8 text-white shadow-[0_20px_50px_-24px_rgba(44,36,30,0.35)]">
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#EFE7DC]">
                    PERFIL NO GOOGLE
                  </p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-extrabold tabular-nums">
                      {averageRating}
                    </span>
                    <span className="text-sm text-white/80">/ 5.0</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="ml-2 text-xs font-semibold text-[#EFE7DC]">
                      {totalReviewsLabel}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/90">
                    Sua opinião ajuda outros pacientes em Juiz de Fora a conhecerem o atendimento
                    humanizado e transparente da Dra. Rafaella Albuquerque.
                  </p>
                  <div className="mt-6">
                    <a
                      href={CLINIC_DATA.contact.googleReviewsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#614932] transition-colors hover:bg-[#F7F3ED]"
                    >
                      <span>Ver e avaliar no Google</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
