"use client"

import { useState, useEffect, useCallback } from "react"

interface Progress {
  completedLessons: string[]
  questionsAnswered: number
  correctAnswers: number
  wrongAnswers: Record<string, string[]>
}

const defaultProgress: Progress = {
  completedLessons: [],
  questionsAnswered: 0,
  correctAnswers: 0,
  wrongAnswers: {}
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(defaultProgress)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("toquiz-progress")
    if (saved) {
      try {
        setProgress(JSON.parse(saved))
      } catch {
        setProgress(defaultProgress)
      }
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("toquiz-progress", JSON.stringify(progress))
    }
  }, [progress, mounted])

  const markLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId]
    }))
  }, [])

  const recordAnswer = useCallback((lessonId: string, questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const newWrongAnswers = { ...prev.wrongAnswers }
      if (!isCorrect) {
        if (!newWrongAnswers[lessonId]) {
          newWrongAnswers[lessonId] = []
        }
        if (!newWrongAnswers[lessonId].includes(questionId)) {
          newWrongAnswers[lessonId].push(questionId)
        }
      }
      return {
        ...prev,
        questionsAnswered: prev.questionsAnswered + 1,
        correctAnswers: isCorrect ? prev.correctAnswers + 1 : prev.correctAnswers,
        wrongAnswers: newWrongAnswers
      }
    })
  }, [])

  const isLessonComplete = useCallback((lessonId: string) => {
    return progress.completedLessons.includes(lessonId)
  }, [progress.completedLessons])

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress)
  }, [])

  return {
    progress,
    markLessonComplete,
    recordAnswer,
    isLessonComplete,
    resetProgress
  }
}
