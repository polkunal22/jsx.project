import { useState } from 'react'
import Badge from './Badge'
import Button from './Button'

const OPTION_LETTERS = ['A', 'B', 'C', 'D']

function TopicQuiz({
  topicTitle,
  questions = [],
  savedResult,
  onQuizSubmit,
  onBackToNotes,
}) {
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  if (questions.length === 0) {
    return (
      <p className="text-sm text-slate-600">
        No MCQ questions available for this topic yet.
      </p>
    )
  }

  const answeredCount = Object.keys(selectedAnswers).length
  const allAnswered = answeredCount === questions.length

  const score = questions.reduce(
    (sum, item) =>
      selectedAnswers[item.id] === item.correctIndex ? sum + 1 : sum,
    0,
  )
  const passThreshold = Math.ceil(questions.length * 0.66)
  const passed = score >= passThreshold

  const handleSelectOption = (questionId, optionIndex) => {
    if (submitted) return
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }))
  }

  const handleSubmit = () => {
    if (!allAnswered) return
    setSubmitted(true)
    onQuizSubmit(score, questions.length)
  }

  const handleRetake = () => {
    setSelectedAnswers({})
    setSubmitted(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            MCQ Practice Test
          </p>
          <p className="text-xs text-slate-600">
            {topicTitle} · Pass with {passThreshold}/{questions.length} correct
          </p>
        </div>
        {savedResult && (
          <Badge
            color={
              savedResult.bestScore >= passThreshold ? 'emerald' : 'amber'
            }
          >
            Best: {savedResult.bestScore}/{savedResult.total}
          </Badge>
        )}
      </div>

      {submitted && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 ${
            passed
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-amber-200 bg-amber-50 text-amber-950'
          }`}
        >
          <div>
            <p className="text-sm font-extrabold">
              You scored {score} / {questions.length}{' '}
              {passed ? '— Passed! Topic marked done ✓' : '— Keep Practicing!'}
            </p>
            <p className="mt-0.5 text-xs opacity-90">
              {passed
                ? 'Great job! Review the explanations below or move on to the next topic.'
                : 'Review the correct answers below, check the Topic Notes, and retake the quiz.'}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleRetake}>
            Retake Test
          </Button>
        </div>
      )}

      <div className="space-y-4">
        {questions.map((item, qIndex) => {
          const picked = selectedAnswers[item.id]

          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-3.5"
            >
              <p className="text-sm font-bold text-slate-900">
                Q{qIndex + 1}. {item.question}
              </p>

              <div className="mt-2.5 space-y-2">
                {item.options.map((option, optIndex) => {
                  const isSelected = picked === optIndex
                  const isCorrectOption = item.correctIndex === optIndex

                  let optionClasses =
                    'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40'

                  if (!submitted && isSelected) {
                    optionClasses =
                      'border-indigo-500 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-500'
                  } else if (submitted && isCorrectOption) {
                    optionClasses =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500'
                  } else if (submitted && isSelected && !isCorrectOption) {
                    optionClasses =
                      'border-rose-400 bg-rose-50 text-rose-900 ring-1 ring-rose-400'
                  } else if (submitted) {
                    optionClasses = 'border-slate-200 bg-slate-50/60 text-slate-500'
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelectOption(item.id, optIndex)}
                      className={`flex w-full items-center justify-between gap-2.5 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-all ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      } ${optionClasses}`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[11px] font-bold text-slate-700">
                          {OPTION_LETTERS[optIndex] || optIndex + 1}
                        </span>
                        <span>{option}</span>
                      </span>

                      {submitted && isCorrectOption && (
                        <span className="shrink-0 text-[11px] font-bold text-emerald-700">
                          Correct ✓
                        </span>
                      )}
                      {submitted && isSelected && !isCorrectOption && (
                        <span className="shrink-0 text-[11px] font-bold text-rose-600">
                          Wrong ✗
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>

              {submitted && item.reason && (
                <p className="mt-2.5 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600">
                  <span className="font-bold text-slate-800">Explanation: </span>
                  {item.reason}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <Button variant="ghost" size="sm" onClick={onBackToNotes}>
          ← Back to Topic Notes
        </Button>

        {!submitted ? (
          <Button
            variant="primary"
            size="sm"
            disabled={!allAnswered}
            onClick={handleSubmit}
          >
            {allAnswered
              ? 'Submit MCQ Test'
              : `Answer All Questions (${answeredCount}/${questions.length})`}
          </Button>
        ) : (
          <Button variant="outline" size="sm" onClick={handleRetake}>
            Try Again
          </Button>
        )}
      </div>
    </div>
  )
}

export default TopicQuiz
