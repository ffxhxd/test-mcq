import React from 'react';
import { Chip } from '@mui/material';
import QuizOutlinedIcon from '@mui/icons-material/QuizOutlined';

export default function Header() {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-soft backdrop-blur-sm md:p-8">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
          <QuizOutlinedIcon />
        </div>
        <Chip label="Exam Practice" color="primary" variant="outlined" />
      </div>
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">MCQ Practice Application</h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-600 md:text-base">
          Practice subject wise multiple choice questions in a clean, exam-like interface with instant answer reveal, explanations, and smooth navigation.
        </p>
      </div>
    </div>
  );
}
