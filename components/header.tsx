"use client"

import Image from "next/image"
import Link from "next/link"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function Header() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-primary text-primary-foreground">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.jpeg"
            alt="توكويز"
            width={48}
            height={48}
            className="rounded-lg"
          />
          <div className="flex flex-col">
            <span className="text-lg font-bold">توكويز</span>
            <span className="text-xs opacity-80">منصة تعليمية</span>
          </div>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/tips" className="text-sm hover:opacity-80 transition-opacity hidden sm:block">
            نصائح
          </Link>
          <Link href="/reviews" className="text-sm hover:opacity-80 transition-opacity hidden sm:block">
            آراء الطلاب
          </Link>
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              <span className="sr-only">تبديل الوضع</span>
            </Button>
          )}
        </nav>
      </div>
    </header>
  )
}
