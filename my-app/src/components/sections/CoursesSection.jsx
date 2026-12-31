import { useState } from 'react'
import { CATEGORIES } from '../../data/courseData'
import BackgroundDecor from '../ui/BackgroundDecor'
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
      className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-950/90 to-slate-950 py-16 sm:py-24"
    >
      <BackgroundDecor variant="dark" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Course Catalog"
          title="Basic IT & Programming Courses for Students"
          subtitle="From Computer Basics and MS Office to Python, Java, SQL, JavaScript, C/C++, and Git—open any syllabus to read notes and take MCQ quizzes."
          theme="dark"
        />

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/12 bg-slate-900/75 p-4 shadow-xl shadow-slate-950/40 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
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
                      ? 'bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow-md shadow-indigo-500/30'
                      : 'border border-white/10 bg-white/6 text-slate-200 hover:border-white/20 hover:bg-white/12 hover:text-white'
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
              className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2 text-sm text-white placeholder:text-slate-400 focus:border-sky-400 focus:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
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
          <div className="mt-10 rounded-2xl border border-dashed border-white/20 bg-slate-900/60 p-10 text-center backdrop-blur-md">
            <p className="text-base font-bold text-white">
              No matching IT courses found
            </p>
            <p className="mt-1 text-sm text-slate-400">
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
