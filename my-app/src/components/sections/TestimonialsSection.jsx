import { TESTIMONIALS } from '../../data/courseData'
import SectionHeading from '../ui/SectionHeading'
import TestimonialCard from '../ui/TestimonialCard'

function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="border-y border-slate-200/80 bg-gradient-to-r from-indigo-50/70 via-white to-emerald-50/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Student Stories"
          title="What Students Say About Basic IT"
          subtitle="Real feedback from school and college beginners who built their tech skills here."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((review) => (
            <TestimonialCard
              key={review.id}
              name={review.name}
              role={review.role}
              initials={review.initials}
              course={review.course}
              rating={review.rating}
              quote={review.quote}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
