import { useState } from 'react'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'

const INITIAL_FORM = {
  studentName: '',
  email: '',
  grade: 'High School (9th–12th)',
  message: '',
}

function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setFormData(INITIAL_FORM)
    setSubmitted(false)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F4F8F5] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-sage-dots pointer-events-none absolute inset-0 opacity-50"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-[#D4E5DB] bg-white shadow-xl shadow-[#10281E]/8 lg:grid-cols-12">
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#102C21] via-[#174231] to-[#205943] p-7 text-white sm:p-10 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-12 h-56 w-56 rounded-full bg-[#F4B427]/20 blur-2xl"
            />
            <div className="relative z-10">
              <SectionHeading
                badge="Student Support"
                title="Need Help Choosing a Course?"
                subtitle="Send a quick note to our student mentor desk. We'll help you pick the right starting module for your grade or college stream."
                align="left"
                theme="dark"
              />
            </div>

            <div className="relative z-10 mt-8 space-y-3 rounded-2xl border border-white/15 bg-white/10 p-5 text-sm text-[#DCECE3] backdrop-blur-xs">
              <p>
                <span className="font-bold text-white">Batch Timings:</span>{' '}
                Self-paced + Weekend Doubt Sessions
              </p>
              <p>
                <span className="font-bold text-white">Requirements:</span>{' '}
                Any laptop, desktop, or school lab PC
              </p>
              <p>
                <span className="font-bold text-white">Email Desk:</span>{' '}
                <a
                  href="mailto:polkunal22@gmail.com"
                  className="font-semibold text-[#F8C64A] underline decoration-[#F8C64A]/60 underline-offset-2 hover:text-white"
                >
                  polkunal22@gmail.com
                </a>
              </p>
            </div>
          </div>

          <div className="p-7 sm:p-10 lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                <p className="text-lg font-extrabold text-emerald-900">
                  Request Received, {formData.studentName}!
                </p>
                <p className="mt-2 text-sm text-emerald-800">
                  We&apos;ve sent a starter IT &amp; Coding syllabus guide to{' '}
                  <span className="font-semibold">{formData.email}</span> for{' '}
                  <span className="font-semibold">{formData.grade}</span>.
                </p>
                <div className="mt-5">
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    Send Another Question
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="studentName"
                      className="block text-sm font-semibold text-[#1A3B2D]"
                    >
                      Student Name
                    </label>
                    <input
                      id="studentName"
                      name="studentName"
                      type="text"
                      required
                      value={formData.studentName}
                      onChange={handleChange}
                      placeholder="e.g. Riya Verma"
                      className="mt-1.5 w-full rounded-xl border border-[#C6DDD0] bg-[#F7FBF8] px-3.5 py-2.5 text-sm text-[#10281E] placeholder:text-[#749184] focus:border-[#1B6347] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B6347]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-[#1A3B2D]"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="student@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#C6DDD0] bg-[#F7FBF8] px-3.5 py-2.5 text-sm text-[#10281E] placeholder:text-[#749184] focus:border-[#1B6347] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B6347]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="grade"
                    className="block text-sm font-semibold text-[#1A3B2D]"
                  >
                    Current Level
                  </label>
                  <select
                    id="grade"
                    name="grade"
                    value={formData.grade}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-[#C6DDD0] bg-[#F7FBF8] px-3.5 py-2.5 text-sm text-[#10281E] focus:border-[#1B6347] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B6347]/20"
                  >
                    <option>Middle School (6th–8th)</option>
                    <option>High School (9th–12th)</option>
                    <option>College / Undergraduate</option>
                    <option>Self-Learner / Job Prep</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#1A3B2D]"
                  >
                    What would you like to learn?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Ask about Python, Java, SQL, MS Office, Computer Basics, or study schedule..."
                    className="mt-1.5 w-full rounded-xl border border-[#C6DDD0] bg-[#F7FBF8] px-3.5 py-2.5 text-sm text-[#10281E] placeholder:text-[#749184] focus:border-[#1B6347] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B6347]/20"
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                  Request Free Student Guide
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
