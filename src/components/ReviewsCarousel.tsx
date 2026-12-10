"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { ReviewItem } from "@/lib/types";

export function ReviewsCarousel({ reviews }: { reviews: ReviewItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = direction === "left" ? -360 : 360;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  if (reviews.length === 0) {
    return (
      <div className="mt-14 rounded-[18px] border border-dashed border-[var(--line)] bg-[var(--card)] px-6 py-10 text-center">
        <div className="mb-2 flex justify-center gap-1 text-[#F59E0B]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <h3 className="text-[1.08rem] font-semibold text-[var(--text)]">
          Customer Reviews
        </h3>
        <p className="mt-1.5 text-[0.92rem] text-[var(--mute)]">
          Approved customer reviews will appear here, linked to their projects.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-14">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[1.2rem] font-semibold text-[var(--text)] sm:text-[1.25rem]">
            Customer Reviews
          </h3>
          <p className="text-[0.88rem] font-normal text-[var(--mute)] sm:text-[0.92rem]">
            Verified client feedback linked to completed projects.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Previous review"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-[var(--line)] bg-[var(--card)] text-[var(--text)] hover:border-[var(--blue)]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Next review"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-[var(--line)] bg-[var(--card)] text-[var(--text)] hover:border-[var(--blue)]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
      >
        {reviews.map((review) => (
          <article
            key={review.id}
            className="min-w-[260px] flex-1 snap-start rounded-[18px] border border-[var(--line)] bg-[var(--card)] p-5 sm:min-w-[340px] sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex gap-1 text-[#F59E0B]">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-4 w-4 ${
                      idx < review.rating ? "fill-current" : "opacity-25"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[0.78rem] text-[var(--mute)]">
                {new Date(review.reviewDate).toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </span>
            </div>

            <p className="text-[0.95rem] font-normal leading-relaxed text-[var(--text)]">
              &ldquo;{review.reviewText}&rdquo;
            </p>

            <div className="mt-5 flex items-center gap-3 border-t border-[var(--line)] pt-3.5">
              {review.projectThumbnail && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={review.projectThumbnail}
                  alt={review.projectName}
                  className="h-10 w-14 shrink-0 rounded-lg border border-[var(--line)] object-cover"
                />
              )}
              <div className="min-w-0">
                <div className="truncate text-[0.92rem] font-semibold text-[var(--text)]">
                  {review.customerName}
                </div>
                <div className="truncate text-[0.8rem] font-medium text-[var(--cyan)]">
                  {review.projectName}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
