"use client"

import { useEffect, useState } from "react"

const EXAM_DATE = new Date("2026-06-01T08:00:00")

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const calculateTimeLeft = () => {
      const difference = EXAM_DATE.getTime() - new Date().getTime()
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        })
      }
    }
    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [])

  if (!mounted) return null

  return (
    <div className="bg-card border border-border rounded-xl p-6 text-center">
      <h3 className="text-lg font-bold text-foreground mb-4">العد التنازلي للامتحان الوزاري</h3>
      <div className="flex justify-center gap-4">
        <TimeUnit value={timeLeft.days} label="يوم" />
        <TimeUnit value={timeLeft.hours} label="ساعة" />
        <TimeUnit value={timeLeft.minutes} label="دقيقة" />
        <TimeUnit value={timeLeft.seconds} label="ثانية" />
      </div>
    </div>
  )
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-primary text-primary-foreground rounded-lg w-14 h-14 flex items-center justify-center text-2xl font-bold">
        {value.toString().padStart(2, "0")}
      </div>
      <span className="text-xs text-muted-foreground mt-2">{label}</span>
    </div>
  )
}
