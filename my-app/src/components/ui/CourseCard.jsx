import Badge from './Badge'
import Button from './Button'
import Icon from './Icon'

const ICON_BG_CLASSES = {
  indigo: 'bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/30',
  emerald: 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30',
  sky: 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/30',
  amber: 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/30',
  rose: 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/30',
  slate: 'bg-slate-500/20 text-slate-200 ring-1 ring-slate-400/30',
}

const TOP_ACCENT_CLASSES = {
  indigo: 'from-indigo-500 via-sky-400 to-indigo-500',
  emerald: 'from-emerald-400 via-teal-400 to-emerald-500',
  sky: 'from-sky-400 via-cyan-400 to-indigo-400',
  amber: 'from-amber-400 via-orange-400 to-amber-500',
  rose: 'from-rose-400 via-pink-500 to-indigo-400',
  slate: 'from-slate-400 via-sky-400 to-slate-400',
}

function CourseCard({
  course,
  isEnrolled,
  completedCount = 0,
  onToggleEnroll,
  onOpenSyllabus,
}) {
  const totalPreviewLessons = course.lessons.length
  const progressPercent = Math.round((completedCount / totalPreviewLessons) * 100)

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-slate-900/75 p-6 shadow-lg shadow-slate-950/40 backdrop-blur-md transition-all duration-200 hover:-translate-y-1.5 hover:border-sky-400/45 hover:bg-slate-900/95 hover:shadow-xl hover:shadow-indigo-500/15">
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-75 transition-opacity group-hover:opacity-100 ${TOP_ACCENT_CLASSES[course.badgeColor] || TOP_ACCENT_CLASSES.indigo}`}
      />

      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${ICON_BG_CLASSES[course.badgeColor] || ICON_BG_CLASSES.indigo}`}
        >
          <Icon name={course.icon} className="h-6 w-6" />
        </div>
        <div className="flex flex-wrap justify-end gap-1.5">
          <Badge color={course.badgeColor}>{course.category}</Badge>
          <Badge color="slate">{course.level}</Badge>
        </div>
      </div>

      <h3 className="mt-5 text-lg font-bold text-white transition-colors group-hover:text-sky-300">
        {course.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
        {course.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {course.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-white/10 bg-white/6 px-2.5 py-1 text-xs font-medium text-slate-200"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-slate-400">
        <span>{course.duration}</span>
        <span>{course.lessonCount} Lessons</span>
        <span className="font-semibold text-emerald-400">Free for Students</span>
      </div>

      {isEnrolled && (
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-300">
            <span>Progress</span>
            <span className="text-emerald-400">{progressPercent}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onOpenSyllabus(course)}
        >
          View Syllabus
        </Button>
        <Button
          variant={isEnrolled ? 'success' : 'primary'}
          size="sm"
          onClick={() => onToggleEnroll(course.id)}
        >
          {isEnrolled ? 'Enrolled ✓' : 'Enroll Now'}
        </Button>
      </div>
    </article>
  )
}

export default CourseCard
