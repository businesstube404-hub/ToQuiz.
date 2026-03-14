"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { motivationalMessages, subjects } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Home, RotateCcw, Trophy, Target } from "lucide-react"

function ResultsContent() {
  const searchParams = useSearchParams()
  const score = parseInt(searchParams.get("score") || "0", 10)
  const lessonId = searchParams.get("lessonId") || ""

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

  const getMotivationalMessage = () => {
    if (score >= 80) {
      return motivationalMessages[Math.floor(Math.random() * 5)]
    } else {
      return motivationalMessages[5 + Math.floor(Math.random() * 2)]
    }
  }

  const motivation = getMotivationalMessage()

  const getScoreColor = () => {
    if (score >= 80) return "text-accent"
    if (score >= 60) return "text-amber-500"
    return "text-destructive"
  }

  const getScoreBackground = () => {
    if (score >= 80) return "from-accent/20 to-accent/5"
    if (score >= 60) return "from-amber-500/20 to-amber-500/5"
    return "from-destructive/20 to-destructive/5"
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-lg mx-auto">
            <div className={`bg-gradient-to-b ${getScoreBackground()} rounded-3xl p-8 text-center border border-border`}>
              <div className="mb-6">
                {score >= 80 ? (
                  <Trophy className="h-16 w-16 mx-auto text-accent" />
                ) : (
                  <Target className="h-16 w-16 mx-auto text-muted-foreground" />
                )}
              </div>

              <h1 className="text-2xl font-bold text-foreground mb-2">
                {lesson ? lesson.title : "نتيجة الامتحان"}
              </h1>

              {subject && (
                <p className="text-muted-foreground mb-6">{subject.name}</p>
              )}

              <div className={`text-7xl font-bold ${getScoreColor()} mb-2`}>
                {score}%
              </div>

              <p className="text-lg text-foreground font-medium mb-6">
                {motivation.message}
              </p>

              <div className="bg-card rounded-xl p-4 mb-8 border border-border">
                <p className="text-sm text-muted-foreground mb-2">آية قرآنية</p>
                <p className="text-foreground font-medium leading-relaxed">
                  {`"${motivation.verse}"`}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {lesson && subject && (
                  <Link href={`/exam/${lessonId}`} className="w-full">
                    <Button variant="outline" className="w-full gap-2">
                      <RotateCcw className="h-4 w-4" />
                      إعادة الامتحان
                    </Button>
                  </Link>
                )}

                {subject && (
                  <Link href={`/subject/${subject.id}`} className="w-full">
                    <Button variant="outline" className="w-full">
                      العودة للدروس
                    </Button>
                  </Link>
                )}

                <Link href="/" className="w-full">
                  <Button className="w-full gap-2">
                    <Home className="h-4 w-4" />
                    الصفحة الرئيسية
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function Page() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background"><p className="text-foreground">جاري التحميل...</p></div>}>
        <ResultsContent />
      </Suspense>
    </ThemeProvider>
  )
}
