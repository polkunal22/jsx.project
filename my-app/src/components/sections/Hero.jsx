import BackgroundDecor from '../ui/BackgroundDecor'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Icon from '../ui/Icon'

function Hero({
  enrolledCount,
  totalCourses,
  completedLessonsCount,
  totalLessonsCount,
  onOpenDrawer,
}) {
  const overallPercent =
    totalLessonsCount > 0
      ? Math.round((completedLessonsCount / totalLessonsCount) * 100)
      : 0

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900 pb-24 pt-16 text-white sm:pb-28 sm:pt-24"
    >
      <BackgroundDecor variant="hero" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <Badge
            color="sky"
            className="mb-5 bg-sky-400/15 text-sky-200 ring-sky-400/30"
          >
            2026 Student Edition · 100% Free Starter Track
          </Badge>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Learn{' '}
            <span className="bg-gradient-to-r from-sky-300 via-indigo-300 to-emerald-300 bg-clip-text text-transparent">
              Basic IT Skills
            </span>{' '}
            Built for Today&apos;s Students
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Start from zero and build real computer confidence—from hardware
            basics, MS Office, and cloud tools to online safety, interactive MCQ
            tests, and creating your very first webpage.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button
              href="#courses"
              variant="primary"
              size="lg"
              className="bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-400 hover:to-sky-400 shadow-lg shadow-indigo-500/30"
            >
              Explore IT Courses
            </Button>
            <Button href="#roadmap" variant="outlineDark" size="lg">
              View 8-Week Roadmap
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="check" className="h-4 w-4 text-emerald-400" />
              No prior IT background needed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="check" className="h-4 w-4 text-emerald-400" />
              Topic notes &amp; MCQ tests
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="check" className="h-4 w-4 text-emerald-400" />
              Hands-on student projects
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-[1.75rem] bg-gradient-to-br from-sky-400/40 via-indigo-500/30 to-emerald-400/30 blur-md"
            />
            <div className="relative rounded-3xl border border-white/20 bg-white/95 p-6 text-slate-900 shadow-2xl shadow-slate-950/50 backdrop-blur-md sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    Student Dashboard Preview
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">
                    Your Basic IT Progress
                  </h2>
                </div>
                <Badge color="emerald">Live</Badge>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Enrolled Courses
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">
                    {enrolledCount}{' '}
                    <span className="text-sm font-semibold text-slate-400">
                      / {totalCourses}
                    </span>
                  </p>
                </div>
                <div className="rounded-2xl border border-indigo-100/70 bg-indigo-50/50 p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Topics Checked
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-indigo-600">
                    {completedLessonsCount}{' '}
                    <span className="text-sm font-semibold text-slate-400">
                      / {totalLessonsCount}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Overall Syllabus Completion</span>
                  <span>{overallPercent}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 transition-all duration-300"
                    style={{ width: `${overallPercent}%` }}
                  />
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-600">
                <li className="flex items-center gap-2.5 rounded-xl bg-indigo-50/80 px-3.5 py-2.5 font-medium text-indigo-900">
                  <Icon name="desktop" className="h-4 w-4 shrink-0 text-indigo-600" />
                  Step 1: Enroll in Computer Fundamentals
                </li>
                <li className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5">
                  <Icon name="document" className="h-4 w-4 shrink-0 text-emerald-600" />
                  Step 2: Read topic notes &amp; pass MCQ quizzes
                </li>
                <li className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5">
                  <Icon name="code" className="h-4 w-4 shrink-0 text-amber-600" />
                  Step 3: Build your first HTML &amp; Tailwind site
                </li>
              </ul>

              <div className="mt-6">
                <Button
                  variant="secondary"
                  size="md"
                  className="w-full"
                  onClick={onOpenDrawer}
                >
                  Open My Learning List ({enrolledCount})
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
