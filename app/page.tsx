"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Countdown } from "@/components/countdown"
import { SubjectCard } from "@/components/subject-card"
import { AdSidebar } from "@/components/ad-sidebar"
import { ThemeProvider } from "@/components/theme-provider"
import { subjects } from "@/lib/data"
import { useProgress } from "@/hooks/use-progress"
import { BookOpen, Users, Award } from "lucide-react"

function HomePage() {
  const { progress } = useProgress()

  const getCompletedLessonsCount = (subjectId: string) => {
    const subject = subjects.find((s) => s.id === subjectId)
    if (!subject) return 0
    return subject.lessons.filter((lesson) =>
      progress.completedLessons.includes(lesson.id)
    ).length
  }

  const totalQuestions = subjects.reduce(
    (acc, subject) =>
      acc + subject.lessons.reduce((lessonAcc, lesson) => lessonAcc + lesson.questions.length, 0),
    0
  )

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-8">
            <div className="flex-1 min-w-0">
              <section className="mb-8">
                <div className="bg-gradient-to-l from-primary to-primary/80 rounded-2xl p-8 text-primary-foreground">
                  <h1 className="text-3xl font-bold mb-3 text-balance">
                    مرحباً بك في توكويز
                  </h1>
                  <p className="text-lg opacity-90 mb-6 leading-relaxed">
                    منصة تعليمية مخصصة لطلاب التوجيهي في الأردن لمراجعة امتحانات سابقة بطريقة بسيطة واحترافية
                  </p>
                  <div className="flex flex-wrap gap-6">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      <span>{totalQuestions} سؤال</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      <span>4 مواد دراسية</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      <span>أسئلة وزارية</span>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <Countdown />
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">اختر المادة</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {subjects.map((subject) => (
                    <SubjectCard
                      key={subject.id}
                      subject={subject}
                      completedLessons={getCompletedLessonsCount(subject.id)}
                    />
                  ))}
                </div>
              </section>

              <section className="mb-8">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h2 className="text-xl font-bold text-foreground mb-4">إحصائياتك</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <StatCard label="الدروس المكتملة" value={progress.completedLessons.length} />
                    <StatCard label="الأسئلة المحلولة" value={progress.questionsAnswered} />
                    <StatCard label="الإجابات الصحيحة" value={progress.correctAnswers} />
                    <StatCard
                      label="نسبة النجاح"
                      value={
                        progress.questionsAnswered > 0
                          ? `${Math.round((progress.correctAnswers / progress.questionsAnswered) * 100)}%`
                          : "0%"
                      }
                    />
                  </div>
                </div>
              </section>
            </div>
            <AdSidebar />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-secondary rounded-lg p-4 text-center">
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  )
}

export default function Page() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <HomePage />
    </ThemeProvider>
  )
}
