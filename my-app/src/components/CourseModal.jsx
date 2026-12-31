import { useEffect, useState } from 'react'
import { TOPIC_QUIZZES } from '../data/topicQuizzes'
import Badge from './ui/Badge'
import Button from './ui/Button'
import Icon from './ui/Icon'
import SyllabusLessonItem from './ui/SyllabusLessonItem'

function CourseModal({
  course,
  isEnrolled,
  completedLessons,
  quizScores = {},
  onClose,
  onToggleEnroll,
  onToggleLesson,
  onSaveQuizResult,
}) {
  const [expandedLessonIds, setExpandedLessonIds] = useState(() =>
    course?.lessons?.[0] ? [course.lessons[0].id] : [],
  )

  useEffect(() => {
    if (!course) return undefined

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
  }, [course, onClose])

  if (!course) return null

  const completedInCourse = course.lessons.filter((lesson) =>
    completedLessons.includes(lesson.id),
  ).length
  const quizzesPassed = course.lessons.filter((lesson) => {
    const res = quizScores[lesson.id]
    return res && res.bestScore >= Math.ceil(res.total * 0.66)
  }).length
  const progress = Math.round((completedInCourse / course.lessons.length) * 100)
  const allExpanded = expandedLessonIds.length === course.lessons.length

  const handleToggleExpand = (lessonId) => {
    setExpandedLessonIds((prev) =>
      prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId],
    )
  }

  const handleToggleAll = () => {
    setExpandedLessonIds(
      allExpanded ? [] : course.lessons.map((lesson) => lesson.id),
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-slate-900 text-slate-100 shadow-2xl shadow-slate-950/80"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-gradient-to-r from-indigo-950/90 via-slate-900 to-slate-900 p-6">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-sky-300 ring-1 ring-sky-400/30">
              <Icon name={course.icon} className="h-6 w-6" />
            </div>
            <div>
              <div className="mb-1.5 flex flex-wrap gap-1.5">
                <Badge color={course.badgeColor}>{course.category}</Badge>
                <Badge color="slate">{course.duration}</Badge>
                <Badge color="emerald">
                  Quizzes Passed: {quizzesPassed}/{course.lessons.length}
                </Badge>
              </div>
              <h3
                id="course-modal-title"
                className="text-xl font-extrabold text-white"
              >
                {course.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close syllabus modal"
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

        <div className="max-h-[70vh] overflow-y-auto p-6">
          <p className="text-sm leading-relaxed text-slate-300">
            {course.summary}
          </p>

          <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-300">
              <span>Lesson Checklist Progress</span>
              <span className="text-emerald-400">
                {completedInCourse}/{course.lessons.length} done ({progress}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-white">
                  Core Syllabus Topics &amp; MCQ Tests
                </h4>
                <p className="text-xs text-slate-400">
                  Click any topic to read its explanation and take its 3-question MCQ quiz.
                </p>
              </div>
              <button
                type="button"
                onClick={handleToggleAll}
                className="cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold text-sky-400 hover:bg-white/10 hover:text-sky-300"
              >
                {allExpanded ? 'Collapse All' : 'Expand All'}
              </button>
            </div>

            <ul className="mt-3 space-y-2.5">
              {course.lessons.map((lesson, idx) => (
                <SyllabusLessonItem
                  key={lesson.id}
                  index={idx}
                  lesson={lesson}
                  quizQuestions={TOPIC_QUIZZES[lesson.id] || []}
                  quizResult={quizScores[lesson.id]}
                  isDone={completedLessons.includes(lesson.id)}
                  isExpanded={expandedLessonIds.includes(lesson.id)}
                  onToggleExpand={() => handleToggleExpand(lesson.id)}
                  onToggleComplete={() => onToggleLesson(lesson.id, course.id)}
                  onQuizSubmit={(score, total) =>
                    onSaveQuizResult(lesson.id, course.id, score, total)
                  }
                />
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-slate-950/70 px-6 py-4">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button
            variant={isEnrolled ? 'success' : 'primary'}
            size="md"
            onClick={() => onToggleEnroll(course.id)}
          >
            {isEnrolled ? 'Enrolled in My Courses ✓' : 'Enroll in This Course'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default CourseModal
