import { useEffect, useState } from 'react'
import CourseModal from './components/CourseModal'
import EnrolledDrawer from './components/EnrolledDrawer'
import ContactSection from './components/sections/ContactSection'
import CoursesSection from './components/sections/CoursesSection'
import FeaturesSection from './components/sections/FeaturesSection'
import Footer from './components/sections/Footer'
import Hero from './components/sections/Hero'
import Navbar from './components/sections/Navbar'
import RoadmapSection from './components/sections/RoadmapSection'
import StatsSection from './components/sections/StatsSection'
import TestimonialsSection from './components/sections/TestimonialsSection'
import InteractiveBackground from './components/ui/InteractiveBackground'
import { BACKGROUND_THEMES } from './data/backgroundThemes'
import { COURSES } from './data/courseData'

const ENROLLED_STORAGE_KEY = 'techstart_enrolled_courses'
const LESSONS_STORAGE_KEY = 'techstart_completed_lessons'
const QUIZZES_STORAGE_KEY = 'techstart_quiz_scores'
const THEME_STORAGE_KEY = 'techstart_bg_theme'

function readStoredArray(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

function readStoredObject(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : fallback
  } catch {
    return fallback
  }
}

function readStoredTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    return saved && BACKGROUND_THEMES[saved] ? saved : 'aurora'
  } catch {
    return 'aurora'
  }
}

function App() {
  const [enrolledIds, setEnrolledIds] = useState(() =>
    readStoredArray(ENROLLED_STORAGE_KEY, ['computer-fundamentals']),
  )
  const [completedLessons, setCompletedLessons] = useState(() =>
    readStoredArray(LESSONS_STORAGE_KEY, ['cf-1']),
  )
  const [quizScores, setQuizScores] = useState(() =>
    readStoredObject(QUIZZES_STORAGE_KEY, {}),
  )
  const [bgTheme, setBgTheme] = useState(readStoredTheme)
  const [activeCourseId, setActiveCourseId] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const activeCourse =
    COURSES.find((course) => course.id === activeCourseId) ?? null

  useEffect(() => {
    try {
      localStorage.setItem(ENROLLED_STORAGE_KEY, JSON.stringify(enrolledIds))
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [enrolledIds])

  useEffect(() => {
    try {
      localStorage.setItem(
        LESSONS_STORAGE_KEY,
        JSON.stringify(completedLessons),
      )
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [completedLessons])

  useEffect(() => {
    try {
      localStorage.setItem(QUIZZES_STORAGE_KEY, JSON.stringify(quizScores))
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [quizScores])

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, bgTheme)
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [bgTheme])

  const totalLessonsCount = COURSES.reduce(
    (sum, course) => sum + course.lessons.length,
    0,
  )

  const handleToggleEnroll = (courseId) => {
    setEnrolledIds((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId],
    )
  }

  const handleToggleLesson = (lessonId, courseId) => {
    const isCompleting = !completedLessons.includes(lessonId)

    setCompletedLessons((prev) =>
      prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId],
    )

    if (isCompleting && courseId) {
      setEnrolledIds((prev) =>
        prev.includes(courseId) ? prev : [...prev, courseId],
      )
    }
  }

  const handleSaveQuizResult = (lessonId, courseId, score, total) => {
    setQuizScores((prev) => {
      const existing = prev[lessonId]
      const bestScore = existing ? Math.max(existing.bestScore, score) : score
      return {
        ...prev,
        [lessonId]: { bestScore, total },
      }
    })

    if (score >= Math.ceil(total * 0.66)) {
      setCompletedLessons((prev) =>
        prev.includes(lessonId) ? prev : [...prev, lessonId],
      )
      if (courseId) {
        setEnrolledIds((prev) =>
          prev.includes(courseId) ? prev : [...prev, courseId],
        )
      }
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col text-slate-100">
      <InteractiveBackground theme={bgTheme} />

      <Navbar
        enrolledCount={enrolledIds.length}
        bgTheme={bgTheme}
        onChangeTheme={setBgTheme}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main className="relative z-10 flex-1">
        <Hero
          enrolledCount={enrolledIds.length}
          totalCourses={COURSES.length}
          completedLessonsCount={completedLessons.length}
          totalLessonsCount={totalLessonsCount}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        <StatsSection />

        <CoursesSection
          courses={COURSES}
          enrolledIds={enrolledIds}
          completedLessons={completedLessons}
          onToggleEnroll={handleToggleEnroll}
          onOpenSyllabus={(course) => setActiveCourseId(course.id)}
        />

        <RoadmapSection />

        <FeaturesSection />

        <TestimonialsSection />

        <ContactSection />
      </main>

      <Footer />

      <CourseModal
        key={activeCourseId ?? 'closed'}
        course={activeCourse}
        isEnrolled={activeCourse ? enrolledIds.includes(activeCourse.id) : false}
        completedLessons={completedLessons}
        quizScores={quizScores}
        onClose={() => setActiveCourseId(null)}
        onToggleEnroll={handleToggleEnroll}
        onToggleLesson={handleToggleLesson}
        onSaveQuizResult={handleSaveQuizResult}
      />

      <EnrolledDrawer
        isOpen={drawerOpen}
        courses={COURSES}
        enrolledIds={enrolledIds}
        completedLessons={completedLessons}
        onClose={() => setDrawerOpen(false)}
        onOpenSyllabus={(course) => setActiveCourseId(course.id)}
        onRemoveCourse={handleToggleEnroll}
      />
    </div>
  )
}

export default App
