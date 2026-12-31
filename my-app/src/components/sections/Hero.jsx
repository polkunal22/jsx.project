import heroPencilImg from '../../assets/hero-pencil-stairs.jpg'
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
      className="relative flex min-h-[86vh] items-center overflow-hidden bg-[#7EB094] pb-24 pt-12 sm:pb-28 sm:pt-16"
    >
      {/* Full-bleed Studio Pencil-Stairs Hero Artwork */}
      <img
        src={heroPencilImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[64%_center] sm:object-[58%_center] lg:object-center"
      />

      {/* Soft left-side sage readability scrim keeping the climbing student & pencil stairs crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#7EB094]/88 via-[#7EB094]/45 to-[#7EB094]/70 lg:bg-gradient-to-r lg:from-[#7EB094]/92 lg:via-[#7EB094]/45 lg:to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Editorial Column */}
        <div className="max-w-xl lg:col-span-6 lg:pb-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/88 px-4 py-1.5 text-xs font-bold tracking-wide text-[#102C21] shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#E59E0D]" aria-hidden="true" />
            2026 Student Academy · 100% Free IT &amp; Coding
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0D2118] sm:text-5xl lg:text-6xl">
            Step Up Your{' '}
            <span className="inline-block rounded-2xl bg-[#102C21] px-3 py-0.5 text-[#F8C64A] shadow-md">
              IT &amp; Coding
            </span>{' '}
            Journey
          </h1>

          <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-[#142F23] sm:text-lg">
            Climb step-by-step from Computer Fundamentals &amp; MS Office to
            Python, Java, SQL, and JavaScript—complete with topic explanations
            and 144 interactive MCQ tests.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button href="#courses" variant="primary" size="lg">
              Explore All 12 Courses →
            </Button>
            <Button href="#roadmap" variant="outlineGlass" size="lg">
              View 8-Week Roadmap
            </Button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#10281E] sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1 backdrop-blur-sm">
              <Icon name="check" className="h-4 w-4 text-[#166534]" />
              Zero experience needed
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1 backdrop-blur-sm">
              <Icon name="check" className="h-4 w-4 text-[#166534]" />
              Notes + 144 MCQ tests
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1 backdrop-blur-sm">
              <Icon name="check" className="h-4 w-4 text-[#166534]" />
              Real student projects
            </span>
          </div>
        </div>

        {/* Bottom-Right Floating Glass Progress Card (leaves center student & pencil stairs clear!) */}
        <div className="lg:col-span-6 lg:flex lg:justify-end">
          <div className="w-full max-w-sm rounded-3xl border border-white/80 bg-white/88 p-5 text-[#10281E] shadow-2xl shadow-[#0D2118]/18 backdrop-blur-xl sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-[#D8E7DF] pb-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1C6A4C]">
                  Your Live Progress
                </p>
                <h2 className="mt-0.5 text-base font-extrabold text-[#10281E]">
                  Student Learning Tracker
                </h2>
              </div>
              <span className="rounded-full bg-[#E3F4EB] px-2.5 py-1 text-xs font-bold text-[#145C40]">
                {overallPercent}% Done
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F2F8F5] px-3.5 py-3">
                <p className="text-xs font-medium text-[#4D6B5E]">Enrolled</p>
                <p className="mt-0.5 text-2xl font-extrabold text-[#10281E]">
                  {enrolledCount}
                  <span className="text-xs font-semibold text-[#648274]">
                    {' '}
                    / {totalCourses}
                  </span>
                </p>
              </div>
              <div className="rounded-2xl bg-[#FEF7E4] px-3.5 py-3">
                <p className="text-xs font-medium text-[#7C5A10]">Topics Done</p>
                <p className="mt-0.5 text-2xl font-extrabold text-[#B45309]">
                  {completedLessonsCount}
                  <span className="text-xs font-semibold text-[#A17822]">
                    {' '}
                    / {totalLessonsCount}
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#DCECE3]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#166534] via-[#1E7E57] to-[#F4B427] transition-all duration-300"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
            </div>

            <div className="mt-4">
              <Button
                variant="primary"
                size="sm"
                className="w-full"
                onClick={onOpenDrawer}
              >
                Open My Learning List ({enrolledCount})
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
