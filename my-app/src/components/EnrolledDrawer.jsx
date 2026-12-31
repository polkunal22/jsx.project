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
      className="fixed inset-0 z-50 flex justify-end bg-[#0C1E17]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="My Enrolled Courses"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#D4E5DB] bg-white text-[#10281E] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#DCEBE2] bg-[#EFF7F2] px-6 py-4">
          <div>
            <h3 className="text-lg font-extrabold text-[#10281E]">
              My Enrolled Courses
            </h3>
            <p className="text-xs text-[#4F6D60]">
              {enrolledCourses.length} of {courses.length} IT &amp; coding modules
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close my courses panel"
            className="cursor-pointer rounded-lg p-1.5 text-[#4F6D60] hover:bg-[#DCEBE2] hover:text-[#10281E]"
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
            <div className="rounded-2xl border border-dashed border-[#B7D3C3] bg-[#F7FBF8] p-8 text-center">
              <p className="text-sm font-bold text-[#10281E]">
                No courses enrolled yet
              </p>
              <p className="mt-1 text-xs text-[#547366]">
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
                    className="rounded-2xl border border-[#D4E5DB] bg-[#FAFDFB] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Badge color={course.badgeColor} className="mb-1.5">
                          {course.category}
                        </Badge>
                        <h4 className="text-sm font-bold text-[#10281E]">
                          {course.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveCourse(course.id)}
                        className="cursor-pointer text-xs font-semibold text-rose-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-3">
                      <div className="mb-1 flex justify-between text-xs text-[#4F6D60]">
                        <span>
                          {doneCount}/{course.lessons.length} topics
                        </span>
                        <span className="font-bold text-[#157347]">{percent}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DCECE3]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#166534] to-[#F4B427] transition-all"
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

        <div className="border-t border-[#DCEBE2] bg-[#F5FAF7] p-4">
          <Button variant="primary" size="md" className="w-full" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  )
}

export default EnrolledDrawer
