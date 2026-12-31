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
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="My Enrolled Courses"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              My Enrolled Courses
            </h3>
            <p className="text-xs text-slate-500">
              {enrolledCourses.length} of {courses.length} Basic IT modules
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close my courses panel"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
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
            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center">
              <p className="text-sm font-bold text-slate-800">
                No courses enrolled yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Click &ldquo;Enroll Now&rdquo; on any Basic IT course card to
                add it to your student study list.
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
                    className="rounded-2xl border border-slate-200 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Badge color={course.badgeColor} className="mb-1.5">
                          {course.category}
                        </Badge>
                        <h4 className="text-sm font-bold text-slate-900">
                          {course.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveCourse(course.id)}
                        className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-slate-500 mb-1">
                        <span>
                          {doneCount}/{course.lessons.length} lessons
                        </span>
                        <span>{percent}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all"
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
                        Continue Lessons
                      </Button>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="border-t border-slate-200 p-4">
          <Button variant="secondary" size="md" className="w-full" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  )
}

export default EnrolledDrawer
