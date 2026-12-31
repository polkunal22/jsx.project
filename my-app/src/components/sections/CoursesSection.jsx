import { useState } from 'react'
import { CATEGORIES } from '../../data/courseData'
import Button from '../ui/Button'
import CourseCard from '../ui/CourseCard'
import SectionHeading from '../ui/SectionHeading'

function CoursesSection({
  courses,
  enrolledIds,
  completedLessons,
  onToggleEnroll,
  onOpenSyllabus,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === 'All' || course.category === selectedCategory
    const query = searchTerm.trim().toLowerCase()
    const matchesQuery =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.summary.toLowerCase().includes(query) ||
      course.skills.some((skill) => skill.toLowerCase().includes(query))

    return matchesCategory && matchesQuery
  })

  return (
    <section
      id="courses"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F8F5] via-[#EEF5F1] to-[#F5F9F6] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-sage-dots pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Course Catalog"
          title="Basic IT & Programming Courses for Students"
          subtitle="From Computer Basics and MS Office to Python, Java, SQL, JavaScript, C/C++, and Git—open any syllabus to read notes and take MCQ quizzes."
          theme="light"
        />

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#D4E5DB] bg-white p-4 shadow-md shadow-[#10281E]/5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#102C21] text-[#F8C64A] shadow-sm'
                      : 'bg-[#EEF5F1] text-[#234537] hover:bg-[#DFECE5] hover:text-[#10281E]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search (Python, Java, SQL, Excel)..."
              aria-label="Search IT courses"
              className="w-full rounded-xl border border-[#C6DDD0] bg-[#F7FBF8] px-4 py-2 text-sm text-[#10281E] placeholder:text-[#6B877A] focus:border-[#1E6348] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E6348]/20"
            />
          </div>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const completedCount = course.lessons.filter((lesson) =>
                completedLessons.includes(lesson.id),
              ).length

              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  isEnrolled={enrolledIds.includes(course.id)}
                  completedCount={completedCount}
                  onToggleEnroll={onToggleEnroll}
                  onOpenSyllabus={onOpenSyllabus}
                />
              )
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-[#B7D3C3] bg-white p-10 text-center">
            <p className="text-base font-bold text-[#10281E]">
              No matching IT courses found
            </p>
            <p className="mt-1 text-sm text-[#4F6D60]">
              Try clearing your search or choosing another category.
            </p>
            <div className="mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedCategory('All')
                  setSearchTerm('')
                }}
              >
                Reset Filters
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default CoursesSection
