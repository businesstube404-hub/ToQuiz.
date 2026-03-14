"use client"

import { use, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AdSidebar } from "@/components/ad-sidebar"
import { ThemeProvider } from "@/components/theme-provider"
import { subjects, type Question } from "@/lib/data"
import { useProgress } from "@/hooks/use-progress"
import { ArrowRight, ArrowLeft, CheckCircle2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ExamState {
  currentIndex: number
  answers: Record<string, string>
  showResult: boolean
  selectedOption: string | null
}

function ExamPageContent({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = use(params)
  const router = useRouter()
  const { recordAnswer, markLessonComplete } = useProgress()

  const [state, setState] = useState<ExamState>({
    currentIndex: 0,
    answers: {},
    showResult: false,
    selectedOption: null
  })

  let lesson = null
  let subject = null
  for (const s of subjects) {
    const found = s.lessons.find((l) => l.id === lessonId)
    if (found) {
      lesson = found
      subject = s
      break
    }
  }

  if (!lesson || !subject) {
    notFound()
  }

  const questions = lesson.questions
  const currentQuestion = questions[state.currentIndex]
  const isLastQuestion = state.currentIndex === questions.length - 1
  const progress = ((state.currentIndex + 1) / questions.length) * 100

  const handleSelectOption = useCallback((option: string) => {
    if (state.showResult) return
    setState((prev) => ({ ...prev, selectedOption: option }))
  }, [state.showResult])

  const handleCheckAnswer = useCallback(() => {
    if (!state.selectedOption || !currentQuestion) return

    const isCorrect = state.selectedOption === currentQuestion.correctAnswer
    recordAnswer(lessonId, currentQuestion.id, isCorrect)

    setState((prev) => ({
      ...prev,
      showResult: true,
      answers: { ...prev.answers, [currentQuestion.id]: state.selectedOption as string }
    }))
  }, [state.selectedOption, currentQuestion, lessonId, recordAnswer])

  const handleNext = useCallback(() => {
    if (isLastQuestion) {
      markLessonComplete(lessonId)
      const correctCount = Object.entries(state.answers).filter(([qId, answer]) => {
        const q = questions.find((question) => question.id === qId)
        return q && q.correctAnswer === answer
      }).length + (state.selectedOption === currentQuestion?.correctAnswer ? 1 : 0)

      const total = questions.length
      const percentage = Math.round((correctCount / total) * 100)
      router.push(`/results?score=${percentage}&lessonId=${lessonId}`)
    } else {
      setState((prev) => ({
        ...prev,
        currentIndex: prev.currentIndex + 1,
        showResult: false,
        selectedOption: null
      }))
    }
  }, [isLastQuestion, state.answers, state.selectedOption, currentQuestion, questions, lessonId, markLessonComplete, router])

  const handlePrevious = useCallback(() => {
    if (state.currentIndex > 0) {
      setState((prev) => ({
        ...prev,
        currentIndex: prev.currentIndex - 1,
        showResult: false,
        selectedOption: null
      }))
    }
  }, [state.currentIndex])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-8">
            <div className="flex-1 min-w-0">
              <div className="mb-6">
                <Link href={`/subject/${subject.id}`}>
                  <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
                    <ArrowRight className="h-4 w-4" />
                    العودة للدروس
                  </Button>
                </Link>
              </div>

              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="bg-primary p-6">
                  <div className="flex items-center justify-between text-primary-foreground mb-4">
                    <h1 className="text-xl font-bold">{lesson.title}</h1>
                    <span className="text-sm opacity-80">
                      {state.currentIndex + 1} / {questions.length}
                    </span>
                  </div>
                  <div className="w-full bg-primary-foreground/20 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-primary-foreground transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-8">
                    <p className="text-lg font-medium text-foreground leading-relaxed">
                      {currentQuestion?.text}
                    </p>
                  </div>

                  <div className="space-y-3 mb-8">
                    {currentQuestion && (["A", "B", "C", "D"] as const).map((option) => {
                      const isSelected = state.selectedOption === option
                      const isCorrect = currentQuestion.correctAnswer === option
                      const showCorrect = state.showResult && isCorrect
                      const showWrong = state.showResult && isSelected && !isCorrect

                      return (
                        <button
                          key={option}
                          onClick={() => handleSelectOption(option)}
                          disabled={state.showResult}
                          className={cn(
                            "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-right",
                            !state.showResult && isSelected && "border-primary bg-primary/5",
                            !state.showResult && !isSelected && "border-border hover:border-primary/50 hover:bg-secondary/50",
                            showCorrect && "border-accent bg-accent/10",
                            showWrong && "border-destructive bg-destructive/10",
                            state.showResult && "cursor-default"
                          )}
                        >
                          <span className={cn(
                            "flex items-center justify-center w-10 h-10 rounded-lg font-bold text-sm",
                            !state.showResult && isSelected && "bg-primary text-primary-foreground",
                            !state.showResult && !isSelected && "bg-secondary text-muted-foreground",
                            showCorrect && "bg-accent text-accent-foreground",
                            showWrong && "bg-destructive text-destructive-foreground"
                          )}>
                            {showCorrect && <CheckCircle2 className="h-5 w-5" />}
                            {showWrong && <XCircle className="h-5 w-5" />}
                            {!state.showResult && option}
                            {state.showResult && !showCorrect && !showWrong && option}
                          </span>
                          <span className="flex-1 text-foreground">{currentQuestion.options[option]}</span>
                        </button>
                      )
                    })}
                  </div>

                  {state.showResult && currentQuestion && (
                    <div className="mb-6 p-4 bg-secondary rounded-xl">
                      <p className="text-sm font-medium text-foreground mb-1">التفسير:</p>
                      <p className="text-sm text-muted-foreground">{currentQuestion.explanation}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4">
                    <Button
                      variant="outline"
                      onClick={handlePrevious}
                      disabled={state.currentIndex === 0}
                      className="gap-2"
                    >
                      <ArrowRight className="h-4 w-4" />
                      السابق
                    </Button>

                    {!state.showResult ? (
                      <Button
                        onClick={handleCheckAnswer}
                        disabled={!state.selectedOption}
                        className="flex-1 max-w-xs"
                      >
                        تحقق من الإجابة
                      </Button>
                    ) : (
                      <Button
                        onClick={handleNext}
                        className="flex-1 max-w-xs gap-2"
                      >
                        {isLastQuestion ? "عرض النتيجة" : "التالي"}
                        <ArrowLeft className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <AdSidebar />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function Page({ params }: { params: Promise<{ lessonId: string }> }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <ExamPageContent params={params} />
    </ThemeProvider>
  )
}
