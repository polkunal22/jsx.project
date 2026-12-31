import { useState } from 'react'
import Badge from './Badge'
import Button from './Button'
import TopicQuiz from './TopicQuiz'

function SyllabusLessonItem({
  index,
  lesson,
  quizQuestions = [],
  quizResult,
  isDone,
  isExpanded,
  onToggleExpand,
  onToggleComplete,
  onQuizSubmit,
}) {
  const [activeTab, setActiveTab] = useState('notes')

  const passThreshold = Math.ceil(quizQuestions.length * 0.66)
  const hasPassedQuiz = quizResult && quizResult.bestScore >= passThreshold

  return (
    <li
      className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
        isExpanded
          ? 'border-sky-400/40 bg-indigo-950/50 shadow-md shadow-indigo-950/40'
          : 'border-white/10 bg-white/4 hover:border-white/20 hover:bg-white/6'
      }`}
    >
      <div className="flex items-center gap-3 px-3.5 py-3">
        <input
          type="checkbox"
          checked={isDone}
          onChange={onToggleComplete}
          aria-label={`Mark "${lesson.title}" as completed`}
          className="h-4 w-4 shrink-0 cursor-pointer rounded border-white/30 bg-slate-900 accent-sky-500 focus:ring-sky-400"
        />

        <button
          type="button"
          onClick={onToggleExpand}
          aria-expanded={isExpanded}
          className="flex flex-1 cursor-pointer items-center justify-between gap-3 text-left"
        >
          <span
            className={`text-sm font-semibold transition-colors ${
              isDone
                ? 'text-slate-400 line-through'
                : isExpanded
                  ? 'text-sky-300'
                  : 'text-slate-100 hover:text-sky-300'
            }`}
          >
            {index + 1}. {lesson.title}
          </span>

          <span className="flex shrink-0 items-center gap-2">
            {quizResult && (
              <Badge color={hasPassedQuiz ? 'emerald' : 'amber'}>
                Quiz {quizResult.bestScore}/{quizResult.total}
                {hasPassedQuiz ? ' ✓' : ''}
              </Badge>
            )}
            <span className="hidden rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-slate-300 sm:inline">
              {lesson.duration}
            </span>
            <span className="text-xs font-semibold text-sky-400">
              {isExpanded ? 'Hide' : 'Explain'}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden="true"
              className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                isExpanded ? 'rotate-180 text-sky-400' : ''
              }`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m19.5 8.25-7.5 7.5-7.5-7.5"
              />
            </svg>
          </span>
        </button>
      </div>

      {isExpanded && (
        <div className="border-t border-white/10 bg-slate-950/65 px-4 py-4">
          <div className="mb-4 flex flex-wrap gap-2 border-b border-white/10 pb-3">
            <button
              type="button"
              onClick={() => setActiveTab('notes')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                activeTab === 'notes'
                  ? 'bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow-xs'
                  : 'bg-white/8 text-slate-300 hover:bg-white/14 hover:text-white'
              }`}
            >
              Topic Explanation
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                activeTab === 'quiz'
                  ? 'bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow-xs'
                  : 'bg-white/8 text-slate-300 hover:bg-white/14 hover:text-white'
              }`}
            >
              MCQ Test ({quizQuestions.length} Qs)
            </button>
          </div>

          {activeTab === 'notes' ? (
            <div className="space-y-3.5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  Topic Explanation
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {lesson.explanation}
                </p>
              </div>

              {lesson.keyPoints?.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    What You&apos;ll Learn
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {lesson.keyPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-slate-200"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {lesson.practiceTip && (
                <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200">
                  <span className="font-bold text-amber-300">Try It Yourself: </span>
                  {lesson.practiceTip}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setActiveTab('quiz')}
                >
                  Take MCQ Quiz ({quizQuestions.length} Qs) →
                </Button>
                <Button
                  variant={isDone ? 'success' : 'outline'}
                  size="sm"
                  onClick={onToggleComplete}
                >
                  {isDone ? 'Completed ✓' : 'Mark Topic as Done'}
                </Button>
              </div>
            </div>
          ) : (
            <TopicQuiz
              topicTitle={lesson.title}
              questions={quizQuestions}
              savedResult={quizResult}
              onQuizSubmit={onQuizSubmit}
              onBackToNotes={() => setActiveTab('notes')}
            />
          )}
        </div>
      )}
    </li>
  )
}

export default SyllabusLessonItem
