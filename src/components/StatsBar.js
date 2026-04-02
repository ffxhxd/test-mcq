import React from 'react';
import { useQuiz } from '../context/QuizContext';

const StatCard = ({ label, value }) => (
  <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-soft backdrop-blur-sm">
    <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">{label}</p>
    <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
  </div>
);

export default function StatsBar() {
  const { filteredQuestions, currentQuestionIndex, attemptedCount, selectedSubject } = useQuiz();

  const total = filteredQuestions.length;
  const current = total ? currentQuestionIndex + 1 : 0;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <StatCard label="Selected Subject" value={selectedSubject || 'None'} />
      <StatCard label="Question" value={total ? `${current}/${total}` : '0/0'} />
      <StatCard label="Attempted" value={total ? `${attemptedCount}/${total}` : '0/0'} />
    </div>
  );
}
