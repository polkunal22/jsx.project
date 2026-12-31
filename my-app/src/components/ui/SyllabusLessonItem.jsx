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
          ? 'border-indigo-300 bg-indigo-50/40 shadow-xs'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <div className="flex items-center gap-3 px-3.5 py-3">
        <input
          type="checkbox"
          checked={isDone}
          onChange={onToggleComplete}
          aria-label={`Mark "${lesson.title}" as completed`}
          className="h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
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
                  ? 'text-indigo-700'
                  : 'text-slate-800 hover:text-indigo-600'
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
            <span className="hidden rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 sm:inline">
              {lesson.duration}
            </span>
            <span className="text-xs font-semibold text-indigo-600">
              {isExpanded ? 'Hide' : 'Explain'}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden="true"
              className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
                isExpanded ? 'rotate-180 text-indigo-600' : ''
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
        <div className="border-t border-indigo-100 bg-white px-4 py-4">
          <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-100 pb-3">
            <button
              type="button"
              onClick={() => setActiveTab('notes')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                activeTab === 'notes'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Topic Explanation
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                activeTab === 'quiz'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              MCQ Test ({quizQuestions.length} Qs)
            </button>
          </div>

          {activeTab === 'notes' ? (
            <div className="space-y-3.5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Topic Explanation
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {lesson.explanation}
                </p>
              </div>

              {lesson.keyPoints?.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    What You&apos;ll Learn
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {lesson.keyPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {lesson.practiceTip && (
                <div className="rounded-xl border border-amber-200/80 bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950">
                  <span className="font-bold">Try It Yourself: </span>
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
