import { TESTIMONIALS } from '../../data/courseData'
import SectionHeading from '../ui/SectionHeading'
import TestimonialCard from '../ui/TestimonialCard'

function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="border-y border-[#D4E5DB] bg-gradient-to-r from-[#E4F1EA] via-[#F4F9F6] to-[#FDF6E3] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Student Stories"
          title="What Students Say About TechStart"
          subtitle="Real feedback from school and college beginners who built their IT and coding skills here."
          theme="light"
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
