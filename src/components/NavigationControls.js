import React from 'react';
import { Button } from '@mui/material';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useQuiz } from '../context/QuizContext';

export default function NavigationControls() {
  const { filteredQuestions, currentQuestionIndex, previousQuestion, nextQuestion, resetProgress, selectedSubject } = useQuiz();

  const isStart = currentQuestionIndex === 0;
  const isEnd = filteredQuestions.length === 0 || currentQuestionIndex === filteredQuestions.length - 1;

  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-slate-200/80 bg-white/80 p-5 shadow-soft backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
      <Button
        variant="text"
        color="inherit"
        startIcon={<RestartAltIcon />}
        onClick={resetProgress}
        disabled={!selectedSubject}
      >
        Reset
      </Button>

      <div className="flex gap-3">
        <Button variant="outlined" startIcon={<ArrowBackRoundedIcon />} onClick={previousQuestion} disabled={isStart || !selectedSubject}>
          Previous
        </Button>
        <Button variant="contained" endIcon={<ArrowForwardRoundedIcon />} onClick={nextQuestion} disabled={isEnd || !selectedSubject}>
          Next
        </Button>
      </div>
    </div>
  );
}
