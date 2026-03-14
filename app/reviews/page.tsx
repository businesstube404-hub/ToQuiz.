"use client"

import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AdSidebar } from "@/components/ad-sidebar"
import { ThemeProvider } from "@/components/theme-provider"
import { studentReviews } from "@/lib/data"
import { ArrowRight, Star, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

function ReviewsPageContent() {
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
                <h1 className="text-3xl font-bold mb-2">آراء الطلاب</h1>
                <p className="opacity-90">
                  تعرف على تجارب الطلاب مع منصة توكويز
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {studentReviews.map((review, index) => (
                  <div
                    key={index}
                    className="bg-card border border-border rounded-xl p-5 relative"
                  >
                    <Quote className="absolute top-4 left-4 h-8 w-8 text-muted-foreground/20" />
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-bold">
                          {review.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{review.name}</p>
                        <div className="flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${i < review.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground">{review.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-card border border-border rounded-xl p-6 text-center">
                <p className="text-lg font-medium text-foreground mb-2">
                  انضم إلى آلاف الطلاب
                </p>
                <p className="text-muted-foreground">
                  ابدأ رحلتك نحو التفوق مع توكويز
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
      <ReviewsPageContent />
    </ThemeProvider>
  )
}
