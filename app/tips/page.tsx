"use client"

import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AdSidebar } from "@/components/ad-sidebar"
import { ThemeProvider } from "@/components/theme-provider"
import { tips } from "@/lib/data"
import { ArrowRight, BookOpen, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

function TipsPageContent() {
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

              <div className="bg-gradient-to-l from-primary to-primary/80 rounded-2xl p-8 text-primary-foreground mb-8">
                <h1 className="text-3xl font-bold mb-2">نصائح للامتحان</h1>
                <p className="opacity-90">
                  نصائح مهمة قبل وبعد الامتحان لمساعدتك على التفوق
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-xl overflow-hidden">
                  <div className="bg-accent/10 border-b border-border p-4 flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-accent" />
                    <h2 className="text-xl font-bold text-foreground">قبل الامتحان</h2>
                  </div>
                  <div className="p-4">
                    <ul className="space-y-3">
                      {tips.before.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/20 text-accent text-sm font-bold shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                          <span className="text-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-xl overflow-hidden">
                  <div className="bg-primary/10 border-b border-border p-4 flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-bold text-foreground">بعد الامتحان</h2>
                  </div>
                  <div className="p-4">
                    <ul className="space-y-3">
                      {tips.after.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/20 text-primary text-sm font-bold shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                          <span className="text-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-card border border-border rounded-xl p-6 text-center">
                <p className="text-lg font-medium text-foreground mb-2">دعاء قبل الامتحان</p>
                <p className="text-muted-foreground leading-relaxed">
                  اللهم لا سهل إلا ما جعلته سهلاً، وأنت تجعل الحزن إذا شئت سهلاً
                </p>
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

export default function Page() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <TipsPageContent />
    </ThemeProvider>
  )
}
