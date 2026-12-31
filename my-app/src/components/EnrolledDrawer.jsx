import { useEffect } from 'react'
import Badge from './ui/Badge'
import Button from './ui/Button'

function EnrolledDrawer({
  isOpen,
  courses,
  enrolledIds,
  completedLessons,
  onClose,
  onOpenSyllabus,
  onRemoveCourse,
}) {
  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const enrolledCourses = courses.filter((course) =>
    enrolledIds.includes(course.id),
  )

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="My Enrolled Courses"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-white/15 bg-slate-900 text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-indigo-950/60 px-6 py-4">
          <div>
            <h3 className="text-lg font-extrabold text-white">
              My Enrolled Courses
            </h3>
            <p className="text-xs text-slate-400">
              {enrolledCourses.length} of {courses.length} IT &amp; coding modules
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close my courses panel"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {enrolledCourses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/20 bg-white/4 p-8 text-center">
              <p className="text-sm font-bold text-white">
                No courses enrolled yet
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Click &ldquo;Enroll Now&rdquo; on any course card to add it to
                your student study list.
              </p>
              <div className="mt-4">
                <Button href="#courses" size="sm" onClick={onClose}>
                  Browse Courses
                </Button>
              </div>
            </div>
          ) : (
            <ul className="space-y-4">
              {enrolledCourses.map((course) => {
                const doneCount = course.lessons.filter((lesson) =>
                  completedLessons.includes(lesson.id),
                ).length
                const percent = Math.round(
                  (doneCount / course.lessons.length) * 100,
                )

                return (
                  <li
                    key={course.id}
                    className="rounded-2xl border border-white/12 bg-white/5 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Badge color={course.badgeColor} className="mb-1.5">
                          {course.category}
                        </Badge>
                        <h4 className="text-sm font-bold text-white">
                          {course.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveCourse(course.id)}
                        className="cursor-pointer text-xs font-semibold text-rose-400 hover:text-rose-300 hover:underline"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-3">
                      <div className="mb-1 flex justify-between text-xs text-slate-400">
                        <span>
                          {doneCount}/{course.lessons.length} topics
                        </span>
                        <span className="text-emerald-400">{percent}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => {
                          onClose()
                          onOpenSyllabus(course)
                        }}
                      >
                        Open Syllabus &amp; MCQ Tests
                      </Button>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="border-t border-white/10 bg-slate-950/70 p-4">
          <Button variant="secondary" size="md" className="w-full" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  )
}

export default EnrolledDrawer
