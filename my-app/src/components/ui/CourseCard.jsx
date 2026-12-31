import Badge from './Badge'
import Button from './Button'
import Icon from './Icon'

const ICON_BG_CLASSES = {
  indigo: 'bg-indigo-100 text-indigo-700',
  emerald: 'bg-emerald-100 text-emerald-700',
  sky: 'bg-sky-100 text-sky-700',
  amber: 'bg-amber-100 text-amber-700',
  rose: 'bg-rose-100 text-rose-700',
  slate: 'bg-slate-200 text-slate-700',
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
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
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

      <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
        {course.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">
        {course.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {course.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
        <span>{course.duration}</span>
        <span>{course.lessonCount} Lessons</span>
        <span className="font-semibold text-emerald-600">Free for Students</span>
      </div>

      {isEnrolled && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600 mb-1">
            <span>Progress</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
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
