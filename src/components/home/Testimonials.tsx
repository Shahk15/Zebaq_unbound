import { TESTIMONIALS } from "../../data/shared/testimonials";
import { Split } from "../common/ui";

const GOOGLE_REVIEWS_URL = "https://www.google.com/maps/place/Zebaq+PVT+LTD/@20.322407,85.8078832,17z/data=!4m8!3m7!1s0x3a1909c7ca0d70c3:0xc3ace45edda9fafa!8m2!3d20.322407!4d85.8078832!9m1!1b1!16s%2Fg%2F11k6fkdng9";

export default function Testimonials() {
  return (
    <section data-index="04" data-label="Written Testimonials" className="on-light section bg-glacier">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow" data-reveal>Client stories</p>
            <h2 className="t-xl mt-8"><Split text="Selected Google Reviews" dot /></h2>
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-navy-2" data-reveal>
            What our clients say about working with ZEBAQ
          </p>
        </div>

        <div
          className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 md:auto-rows-fr md:grid md:grid-cols-6 md:gap-6 md:overflow-visible md:pb-0"
          role="region"
          aria-label="Selected Google Reviews. Swipe horizontally on mobile."
        >
          {TESTIMONIALS.map((review, index) => (
            <article
              key={review.name}
              className="flex h-full w-[min(84vw,380px)] shrink-0 snap-start flex-col rounded-[24px] bg-off p-7 text-navy shadow-[0_8px_32px_rgba(10,31,68,.06)] md:col-span-2 md:w-auto"
              style={index >= 3 ? { gridColumnStart: index === 3 ? 2 : 4 } : undefined}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-navy-2">
                  <img src="/images/platforms/google.svg" alt="" className="h-5 w-5" />
                  Google Review
                </span>
              </div>
              <div className="mt-5 text-lg leading-none text-lemon-deep" role="img" aria-label={`${review.rating} out of 5 stars`}>
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{review.name}</h3>
              {review.context && <p className="mt-1 text-sm text-navy-2">{review.context}</p>}
              <p className="mt-5 leading-relaxed text-navy-2">{review.summary}</p>
              <blockquote className="mt-auto border-l-4 border-lemon bg-lemon/15 p-4 font-medium leading-relaxed">
                “{review.excerpt}”
              </blockquote>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-semibold text-off transition-colors hover:bg-lemon hover:text-navy"
          >
            View all Google Reviews <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
