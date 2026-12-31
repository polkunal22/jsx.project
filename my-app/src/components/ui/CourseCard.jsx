import Badge from './Badge'
import Button from './Button'
import Icon from './Icon'

const ICON_BG_CLASSES = {
  indigo: 'bg-[#E3F2EA] text-[#14533C]',
  emerald: 'bg-emerald-100 text-emerald-800',
  sky: 'bg-teal-100 text-teal-800',
  amber: 'bg-amber-100 text-amber-800',
  rose: 'bg-rose-100 text-rose-700',
  slate: 'bg-slate-200 text-slate-700',
}

const TOP_ACCENT_CLASSES = {
  indigo: 'from-[#14533C] via-[#2B8260] to-[#F4B427]',
  emerald: 'from-emerald-600 via-teal-500 to-emerald-500',
  sky: 'from-teal-600 via-emerald-500 to-[#F4B427]',
  amber: 'from-[#E59E0D] via-[#F4B427] to-[#1D6B4D]',
  rose: 'from-rose-500 via-amber-400 to-[#1D6B4D]',
  slate: 'from-slate-600 via-[#2B8260] to-slate-500',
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
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#D4E5DB] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1.5 hover:border-[#246A4D] hover:shadow-xl hover:shadow-[#10281E]/10">
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-85 transition-opacity group-hover:opacity-100 ${TOP_ACCENT_CLASSES[course.badgeColor] || TOP_ACCENT_CLASSES.indigo}`}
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

      <h3 className="mt-5 text-lg font-bold text-[#10281E] transition-colors group-hover:text-[#196245]">
        {course.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#466155]">
        {course.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {course.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md bg-[#EFF6F2] px-2.5 py-1 text-xs font-medium text-[#214335]"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#E6F0EA] pt-4 text-xs font-medium text-[#567467]">
        <span>{course.duration}</span>
        <span>{course.lessonCount} Lessons</span>
        <span className="font-semibold text-[#157347]">Free for Students</span>
      </div>

      {isEnrolled && (
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-[#355547]">
            <span>Progress</span>
            <span className="font-bold text-[#157347]">{progressPercent}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#E3EFE8]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#166534] to-[#F4B427] transition-all duration-300"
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
