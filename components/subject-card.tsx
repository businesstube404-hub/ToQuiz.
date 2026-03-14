"use client"

import Link from "next/link"
import { Calculator, BookOpen, Moon, Landmark } from "lucide-react"
import type { Subject } from "@/lib/data"

const iconMap = {
  calculator: Calculator,
  book: BookOpen,
  moon: Moon,
  landmark: Landmark
}

interface SubjectCardProps {
  subject: Subject
  completedLessons: number
}

export function SubjectCard({ subject, completedLessons }: SubjectCardProps) {
  const Icon = iconMap[subject.icon as keyof typeof iconMap]
  const totalLessons = subject.lessons.length
  const progress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0

  return (
    <Link href={`/subject/${subject.id}`}>
      <div className="group relative bg-card border border-border rounded-xl p-6 transition-all hover:shadow-lg hover:border-primary/50 cursor-pointer">
        <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${subject.color} text-white mb-4`}>
          <Icon className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-2">{subject.name}</h3>
        <p className="text-sm text-muted-foreground mb-4">
          {totalLessons} دروس
        </p>
        <div className="w-full bg-secondary rounded-full h-2">
          <div
            className={`h-2 rounded-full bg-gradient-to-l ${subject.color} transition-all`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {completedLessons} / {totalLessons} مكتمل
        </p>
      </div>
    </Link>
  )
}
