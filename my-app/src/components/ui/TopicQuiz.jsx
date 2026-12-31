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
      <p className="text-sm text-[#4F6D60]">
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
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCEBE2] bg-[#F4F9F6] px-3.5 py-2.5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#17593F]">
            MCQ Practice Test
          </p>
          <p className="text-xs text-[#466155]">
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
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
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
              className="rounded-xl border border-[#DCEBE2] bg-white p-3.5"
            >
              <p className="text-sm font-bold text-[#10281E]">
                Q{qIndex + 1}. {item.question}
              </p>

              <div className="mt-2.5 space-y-2">
                {item.options.map((option, optIndex) => {
                  const isSelected = picked === optIndex
                  const isCorrectOption = item.correctIndex === optIndex

                  let optionClasses =
                    'border-[#D4E5DB] bg-white text-[#234134] hover:border-[#246A4D] hover:bg-[#F2F8F5]'

                  if (!submitted && isSelected) {
                    optionClasses =
                      'border-[#14533C] bg-[#E8F4ED] text-[#10281E] ring-1 ring-[#14533C]'
                  } else if (submitted && isCorrectOption) {
                    optionClasses =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500'
                  } else if (submitted && isSelected && !isCorrectOption) {
                    optionClasses =
                      'border-rose-400 bg-rose-50 text-rose-900 ring-1 ring-rose-400'
                  } else if (submitted) {
                    optionClasses = 'border-[#E6F0EA] bg-[#F8FBF9] text-[#6B877A]'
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
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#E6F1EB] text-[11px] font-bold text-[#174231]">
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
                <p className="mt-2.5 rounded-lg bg-[#F4F9F6] px-3 py-2 text-xs leading-relaxed text-[#355447]">
                  <span className="font-bold text-[#10281E]">Explanation: </span>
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
