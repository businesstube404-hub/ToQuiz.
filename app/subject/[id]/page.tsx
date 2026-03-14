"use client"

import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AdSidebar } from "@/components/ad-sidebar"
import { ThemeProvider } from "@/components/theme-provider"
import { subjects } from "@/lib/data"
import { useProgress } from "@/hooks/use-progress"
import { ArrowRight, CheckCircle2, Circle, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

function SubjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { isLessonComplete } = useProgress()

  const subject = subjects.find((s) => s.id === id)

  if (!subject) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-8">
            <div className="flex-1 min-w-0">
              <div className="mb-6">
                <Link href="/">
                  <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
                    <ArrowRight className="h-4 w-4" />
                    العودة للرئيسية
                  </Button>
                </Link>
              </div>

              <div className={`bg-gradient-to-l ${subject.color} rounded-2xl p-8 text-white mb-8`}>
                <h1 className="text-3xl font-bold mb-2">{subject.name}</h1>
                <p className="opacity-90">
                  {subject.lessons.length} دروس - {subject.lessons.reduce((acc, l) => acc + l.questions.length, 0)} سؤال
                </p>
              </div>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-6">الدروس المتاحة</h2>
                <div className="space-y-4">
                  {subject.lessons.map((lesson, index) => {
                    const completed = isLessonComplete(lesson.id)
                    return (
                      <Link key={lesson.id} href={`/exam/${lesson.id}`}>
                        <div className="group bg-card border border-border rounded-xl p-5 transition-all hover:shadow-md hover:border-primary/50 cursor-pointer">
                          <div className="flex items-center gap-4">
                            <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${completed ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground"}`}>
                              {completed ? (
                                <CheckCircle2 className="h-6 w-6" />
                              ) : (
                                <span className="text-lg font-bold">{index + 1}</span>
                              )}
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                                {lesson.title}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                {lesson.questions.length} سؤال
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              {completed && (
                                <span className="text-xs bg-accent/20 text-accent px-3 py-1 rounded-full">
                                  مكتمل
                                </span>
                              )}
                              <BookOpen className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                            </div>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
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

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <SubjectPage params={params} />
    </ThemeProvider>
  )
}
