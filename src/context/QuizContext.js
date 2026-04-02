import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { quizzes } from '../data/quizzes';

const QuizContext = createContext(null);

const defaultSubject = '';

export function QuizProvider({ children }) {
  const [selectedSubject, setSelectedSubject] = useState(defaultSubject);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const subjects = useMemo(() => {
    return [...new Set(quizzes.question.map((item) => item._subject))];
  }, []);

  const filteredQuestions = useMemo(() => {
    if (!selectedSubject) return [];
    return quizzes.question.filter((item) => item._subject === selectedSubject);
  }, [selectedSubject]);

  const currentQuestion = filteredQuestions[currentQuestionIndex] || null;
  const attemptedCount = useMemo(() => {
    return filteredQuestions.reduce((total, _, index) => {
      const key = `${selectedSubject}-${index}`;
      return selectedAnswers[key] ? total + 1 : total;
    }, 0);
  }, [filteredQuestions, selectedAnswers, selectedSubject]);

  useEffect(() => {
    setCurrentQuestionIndex(0);
    setShowAnswer(false);
  }, [selectedSubject]);

  const selectSubject = (subject) => {
    setSelectedSubject(subject);
  };

  const selectOption = (option) => {
    const key = `${selectedSubject}-${currentQuestionIndex}`;
    setSelectedAnswers((prev) => ({ ...prev, [key]: option }));
  };

  const nextQuestion = () => {
    setCurrentQuestionIndex((prev) => Math.min(prev + 1, filteredQuestions.length - 1));
    setShowAnswer(false);
  };

  const previousQuestion = () => {
    setCurrentQuestionIndex((prev) => Math.max(prev - 1, 0));
    setShowAnswer(false);
  };

  const toggleAnswer = () => {
    setShowAnswer((prev) => !prev);
  };

  const resetProgress = () => {
    setCurrentQuestionIndex(0);
    setShowAnswer(false);
    if (selectedSubject) {
      setSelectedAnswers((prev) => {
        const updated = { ...prev };
        Object.keys(updated).forEach((key) => {
          if (key.startsWith(`${selectedSubject}-`)) {
            delete updated[key];
          }
        });
        return updated;
      });
    }
  };

  const value = {
    subjects,
    selectedSubject,
    currentQuestionIndex,
    showAnswer,
    filteredQuestions,
    currentQuestion,
    attemptedCount,
    selectedAnswers,
    selectSubject,
    selectOption,
    nextQuestion,
    previousQuestion,
    toggleAnswer,
    resetProgress,
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}
