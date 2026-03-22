"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRightIcon } from "@/components/CtaIcons";

type Review = { name: string; rating: number; review: string };

type TestimonialsProps = {
  testimonials: {
    title: string;
    subtitle: string;
    summary: {
      eyebrow: string;
      businessName: string;
      platform: string;
      reviewCountText: string;
      averageRatingText: string;
      badgeLabel: string;
      note: string;
      poweredByText: string;
      ctaLabel: string;
      reviewUrl: string;
    };
    autoplayMs: number;
    reviews: Review[];
    videoTitle: string;
    videos: Array<{ title: string; youtubeEmbedUrl: string }>;
  };
};

function getInitials(name: string) {
  const letters = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return letters || "PT";
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.61 20.08H42V20H24v8h11.3C33.65 32.66 29.2 36 24 36c-6.63 0-12-5.37-12-12s5.37-12 12-12c3.06 0 5.84 1.15 7.96 3.04l5.66-5.66C34.05 6.05 29.27 4 24 4 12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20c0-1.34-.14-2.65-.39-3.92Z"
      />
      <path
        fill="#FF3D00"
        d="M6.31 14.69l6.57 4.82A11.97 11.97 0 0 1 24 12c3.06 0 5.84 1.15 7.96 3.04l5.66-5.66C34.05 6.05 29.27 4 24 4c-7.68 0-14.35 4.34-17.69 10.69Z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.17 0 9.86-1.98 13.41-5.2l-6.19-5.24A11.95 11.95 0 0 1 24 36c-5.18 0-9.62-3.31-11.27-7.91l-6.52 5.02C9.51 39.54 16.22 44 24 44Z"
      />
      <path
        fill="#1976D2"
        d="M43.61 20.08H42V20H24v8h11.3a12.04 12.04 0 0 1-4.08 5.56l.01-.01 6.19 5.24C37 39.12 44 34 44 24c0-1.34-.14-2.65-.39-3.92Z"
      />
    </svg>
  );
}

function GoogleWordmark() {
  return (
    <span className="inline-flex items-center gap-0.5 font-semibold tracking-tight" aria-label="Google">
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#DB4437]">o</span>
      <span className="text-[#F4B400]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#0F9D58]">l</span>
      <span className="text-[#DB4437]">e</span>
    </span>
  );
}

function Stars({ rating }: { rating: number }) {
  const safe = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <div className="flex items-center gap-1" aria-label={`${safe} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < safe;
        return (
          <svg key={index} viewBox="0 0 20 20" className={`h-5 w-5 ${filled ? "text-amber-400" : "text-slate-200"}`} aria-hidden="true">
            <path
              fill="currentColor"
              d="M10 1.5l2.63 5.33 5.88.86-4.25 4.15 1 5.86L10 14.93 4.74 17.7l1-5.86L1.5 7.69l5.88-.86L10 1.5Z"
            />
          </svg>
        );
      })}
    </div>
  );
}

function extractAverageValue(averageRatingText: string) {
  const match = averageRatingText.match(/\d+(\.\d+)?/);
  return match?.[0] ?? "4.9";
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const autoplayTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const settleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentVirtualIndexRef = useRef(0);
  const userPausedRef = useRef(false);

  const reviews = testimonials.reviews;
  const reviewCount = reviews.length;
  const loopedReviews = useMemo(() => (reviewCount > 1 ? [...reviews, ...reviews, ...reviews] : reviews), [reviews, reviewCount]);
  const middleStart = reviewCount;

  const [activeIndex, setActiveIndex] = useState(0);
  const [virtualIndex, setVirtualIndex] = useState(0);
  const averageValue = extractAverageValue(testimonials.summary.averageRatingText);
  const autoplayMs = testimonials.autoplayMs;

  const scrollToVirtualIndex = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const viewport = viewportRef.current;
    const target = slideRefs.current[index];

    if (!viewport || !target) return;

    currentVirtualIndexRef.current = index;
    setVirtualIndex(index);
    viewport.scrollTo({
      left: target.offsetLeft,
      behavior
    });
    setActiveIndex(reviewCount > 0 ? index % reviewCount : 0);
  }, [reviewCount]);

  const normalizeToMiddle = useCallback((index: number) => {
    if (reviewCount <= 1) return index;
    return middleStart + (index % reviewCount);
  }, [middleStart, reviewCount]);

  const stopAutoPlay = useCallback(() => {
    if (autoplayTimeoutRef.current) {
      clearTimeout(autoplayTimeoutRef.current);
      autoplayTimeoutRef.current = null;
    }
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
  }, []);

  const startAutoPlay = useCallback(() => {
    stopAutoPlay();

    if (reviewCount < 2 || userPausedRef.current || document.hidden) return;

    autoplayTimeoutRef.current = setTimeout(() => {
      const nextVirtualIndex = currentVirtualIndexRef.current + 1;
      scrollToVirtualIndex(nextVirtualIndex);
    }, autoplayMs);
  }, [autoplayMs, reviewCount, scrollToVirtualIndex, stopAutoPlay]);

  const pauseAndResumeAutoPlay = useCallback(() => {
    userPausedRef.current = false;
    stopAutoPlay();
    if (reviewCount < 2) return;

    resumeTimeoutRef.current = setTimeout(() => {
      startAutoPlay();
    }, 5000);
  }, [reviewCount, startAutoPlay, stopAutoPlay]);

  useEffect(() => {
    if (reviewCount === 0) return;
    const initialIndex = reviewCount > 1 ? middleStart : 0;
    requestAnimationFrame(() => scrollToVirtualIndex(initialIndex, "auto"));
  }, [middleStart, reviewCount, scrollToVirtualIndex]);

  useEffect(() => {
    startAutoPlay();
    return () => {
      stopAutoPlay();
      if (settleTimeoutRef.current) clearTimeout(settleTimeoutRef.current);
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    };
  }, [startAutoPlay, stopAutoPlay]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateNearest = () => {
      const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      slideRefs.current.forEach((slide, index) => {
        if (!slide) return;
        const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
        const distance = Math.abs(slideCenter - viewportCenter);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      currentVirtualIndexRef.current = nearestIndex;
      setVirtualIndex(nearestIndex);
      setActiveIndex(reviewCount > 0 ? nearestIndex % reviewCount : 0);

      if (settleTimeoutRef.current) clearTimeout(settleTimeoutRef.current);
      settleTimeoutRef.current = setTimeout(() => {
        if (reviewCount <= 1) return;
        if (nearestIndex < middleStart || nearestIndex >= middleStart + reviewCount) {
          scrollToVirtualIndex(normalizeToMiddle(nearestIndex), "auto");
          return;
        }
        startAutoPlay();
      }, 140);
    };

    updateNearest();
    viewport.addEventListener("scroll", updateNearest, { passive: true });
    window.addEventListener("resize", updateNearest);

    return () => {
      viewport.removeEventListener("scroll", updateNearest);
      window.removeEventListener("resize", updateNearest);
      if (settleTimeoutRef.current) clearTimeout(settleTimeoutRef.current);
    };
  }, [middleStart, normalizeToMiddle, reviewCount, scrollToVirtualIndex, startAutoPlay]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleVisibility = () => {
      if (document.hidden) {
        stopAutoPlay();
      } else {
        userPausedRef.current = false;
        startAutoPlay();
      }
    };

    const handlePointerDown = () => {
      userPausedRef.current = true;
      stopAutoPlay();
    };

    const handlePointerUp = () => {
      pauseAndResumeAutoPlay();
    };

    const handlePointerCancel = () => {
      pauseAndResumeAutoPlay();
    };

    const handleMouseEnter = () => {
      userPausedRef.current = true;
      stopAutoPlay();
    };

    const handleMouseLeave = () => {
      pauseAndResumeAutoPlay();
    };

    viewport.addEventListener("pointerdown", handlePointerDown);
    viewport.addEventListener("pointerup", handlePointerUp);
    viewport.addEventListener("pointercancel", handlePointerCancel);
    viewport.addEventListener("mouseenter", handleMouseEnter);
    viewport.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      viewport.removeEventListener("pointerdown", handlePointerDown);
      viewport.removeEventListener("pointerup", handlePointerUp);
      viewport.removeEventListener("pointercancel", handlePointerCancel);
      viewport.removeEventListener("mouseenter", handleMouseEnter);
      viewport.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [pauseAndResumeAutoPlay, startAutoPlay, stopAutoPlay]);

  return (
    <section id="reviews" className="overflow-hidden bg-white py-16 md:py-24">
      <div className="container-main">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-600">{testimonials.summary.eyebrow}</p>
          <h2 className="section-title mt-3">{testimonials.title}</h2>
          <p className="section-subtitle">{testimonials.subtitle}</p>
        </div>

        <div className="mt-8 grid gap-3 xl:grid-cols-[215px_minmax(0,1fr)] xl:items-start">
          <aside className="relative overflow-hidden rounded-[1.35rem] border border-[#d9ebff] bg-white p-3 shadow-[0_18px_40px_-34px_rgba(37,99,235,0.28)] xl:sticky xl:top-24">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#22c1dc] to-[#2563eb]" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-start gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-50 text-xs font-semibold text-slate-700">
                  {testimonials.summary.businessName.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="line-clamp-2 text-[14px] font-semibold leading-tight text-slate-900">{testimonials.summary.businessName}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <p className="text-[1.35rem] font-semibold leading-none tracking-tight text-amber-500">{averageValue}</p>
                    <Stars rating={5} />
                  </div>
                </div>
              </div>

              <p className="mt-2 text-[13px] leading-5 text-slate-600">{testimonials.summary.reviewCountText}</p>

              <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-slate-500">
                <span>{testimonials.summary.poweredByText.replace("Google", "").trim()}</span>
                <GoogleWordmark />
              </div>

              <div className="mt-2.5 inline-flex items-center rounded-full bg-teal-50 px-2 py-1 text-[11px] font-semibold text-teal-700">
                {testimonials.summary.badgeLabel}
              </div>

              <p className="mt-2.5 max-w-xs text-[13px] leading-5 text-slate-600">{testimonials.summary.note}</p>

              <a
                href={testimonials.summary.reviewUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-base cta-neutral cta-sm mt-3 self-start"
              >
                <span>{testimonials.summary.ctaLabel}</span>
                <ArrowRightIcon />
                <GoogleMark />
              </a>
            </div>
          </aside>

          <div className="relative">
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                {reviewCount > 0 ? activeIndex + 1 : 0} / {reviewCount}
              </p>

              <div className="hidden items-center gap-2 min-[480px]:flex">
                <button
                  type="button"
                  onClick={() => {
                    stopAutoPlay();
                    scrollToVirtualIndex(currentVirtualIndexRef.current - 1);
                    pauseAndResumeAutoPlay();
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-[0_10px_25px_-18px_rgba(15,23,42,0.45)] hover:border-blue-200 hover:text-blue-700"
                  aria-label="Show previous review"
                >
                  <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M12.5 4.5 7 10l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopAutoPlay();
                    scrollToVirtualIndex(currentVirtualIndexRef.current + 1);
                    pauseAndResumeAutoPlay();
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-[0_10px_25px_-18px_rgba(15,23,42,0.45)] hover:border-blue-200 hover:text-blue-700"
                  aria-label="Show next review"
                >
                  <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M7.5 4.5 13 10l-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>

            <div
              ref={viewportRef}
              className="scrollbar-hide flex gap-2.5 overflow-x-auto px-1 pb-2 touch-pan-x"
              style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
            >
              {loopedReviews.map((item, idx) => {
                const realIndex = reviewCount > 0 ? idx % reviewCount : 0;
                const isActive = realIndex === activeIndex && idx === virtualIndex;

                return (
                  <div
                    key={`${item.name}-${idx}`}
                    ref={(node) => {
                      slideRefs.current[idx] = node;
                    }}
                    className="min-w-0 shrink-0 basis-[92%] max-w-[92%] snap-start sm:basis-[56%] sm:max-w-none md:basis-[47%] lg:basis-[32.2%] xl:basis-[32.2%]"
                  >
                    <article
                      className={`group relative h-full min-h-[196px] overflow-hidden rounded-[1.15rem] border p-3 shadow-[0_18px_42px_-36px_rgba(15,23,42,0.22)] transition duration-300 sm:p-4 ${
                        isActive
                          ? "border-blue-200 bg-gradient-to-br from-white via-[#f7fbff] to-[#eefcf9] ring-1 ring-blue-100"
                          : "border-[#dbeafe] bg-gradient-to-b from-[#f9fcff] to-white"
                      } hover:-translate-y-1 hover:shadow-[0_30px_70px_-44px_rgba(37,99,235,0.3)]`}
                    >
                      <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#bfdbfe]/70 transition duration-300 group-hover:scale-110" aria-hidden="true" />
                      <div className="absolute -left-8 bottom-0 h-20 w-20 rounded-full bg-[#99f6e4]/50 blur-2xl" aria-hidden="true" />

                      <div className="relative flex h-full flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-white text-[11px] font-semibold tracking-tight text-blue-700 sm:h-11 sm:w-11 sm:text-sm">
                              {getInitials(item.name)}
                            </div>
                            <div className="min-w-0">
                              <h3 className="truncate text-[15px] font-semibold tracking-tight text-slate-900 sm:text-base">{item.name}</h3>
                              <div className="mt-1">
                                <Stars rating={item.rating} />
                              </div>
                            </div>
                          </div>

                          <div className="rounded-full bg-white/90 p-1.5 shadow-[0_10px_25px_-18px_rgba(15,23,42,0.3)] backdrop-blur-sm">
                            <GoogleMark />
                          </div>
                        </div>

                        <div className="compact-scrollbar mt-2.5 max-h-[104px] overflow-y-auto pr-2">
                          <p className="text-[14px] leading-6 text-slate-700 sm:text-sm sm:leading-7">&ldquo;{item.review}&rdquo;</p>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            {reviewCount > 1 && (
              <div className="relative z-10 mt-3 flex items-center justify-center gap-2">
                {reviews.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={`${item.name}-dot-${index}`}
                      type="button"
                      onClick={() => {
                        stopAutoPlay();
                        scrollToVirtualIndex(middleStart + index);
                        pauseAndResumeAutoPlay();
                      }}
                      className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                        isActive ? "bg-blue-600" : "bg-slate-300 hover:bg-slate-400"
                      }`}
                      aria-label={`Go to review ${index + 1}`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {testimonials.videos.length > 0 && (
          <>
            <h3 className="mt-12 text-xl font-semibold text-slate-900">{testimonials.videoTitle}</h3>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {testimonials.videos.map((video) => (
                <article key={video.title} className="card">
                  <p className="mb-3 text-sm font-semibold text-slate-900">{video.title}</p>
                  <div className="overflow-hidden rounded-xl">
                    <iframe
                      src={video.youtubeEmbedUrl}
                      title={video.title}
                      width="100%"
                      height="280"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
