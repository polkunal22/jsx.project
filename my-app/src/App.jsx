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
import { COURSES } from './data/courseData'

const ENROLLED_STORAGE_KEY = 'techstart_enrolled_courses'
const LESSONS_STORAGE_KEY = 'techstart_completed_lessons'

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

function App() {
  const [enrolledIds, setEnrolledIds] = useState(() =>
    readStoredArray(ENROLLED_STORAGE_KEY, ['computer-fundamentals']),
  )
  const [completedLessons, setCompletedLessons] = useState(() =>
    readStoredArray(LESSONS_STORAGE_KEY, ['cf-1']),
  )
  const [activeCourse, setActiveCourse] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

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

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        enrolledCount={enrolledIds.length}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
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
          onOpenSyllabus={(course) => setActiveCourse(course)}
        />

        <RoadmapSection />

        <FeaturesSection />

        <TestimonialsSection />

        <ContactSection />
      </main>

      <Footer />

      <CourseModal
        key={activeCourse?.id ?? 'closed'}
        course={activeCourse}
        isEnrolled={activeCourse ? enrolledIds.includes(activeCourse.id) : false}
        completedLessons={completedLessons}
        onClose={() => setActiveCourse(null)}
        onToggleEnroll={handleToggleEnroll}
        onToggleLesson={handleToggleLesson}
      />

      <EnrolledDrawer
        isOpen={drawerOpen}
        courses={COURSES}
        enrolledIds={enrolledIds}
        completedLessons={completedLessons}
        onClose={() => setDrawerOpen(false)}
        onOpenSyllabus={(course) => setActiveCourse(course)}
        onRemoveCourse={handleToggleEnroll}
      />
    </div>
  )
}

export default App
