import React from 'react';
import { Alert, Button, Chip } from '@mui/material';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { useQuiz } from '../context/QuizContext';

export default function QuestionCard() {
  const { currentQuestion, currentQuestionIndex, selectedSubject, selectedAnswers, selectOption, showAnswer, toggleAnswer } = useQuiz();

  if (!currentQuestion) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-10 text-center shadow-soft">
        <h2 className="text-xl font-semibold text-slate-800">Choose a subject to begin</h2>
        <p className="mt-2 text-sm text-slate-500">Select a topic from the dropdown to load practice questions.</p>
      </div>
    );
  }

  const selectedOption = selectedAnswers[`${selectedSubject}-${currentQuestionIndex}`];

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft transition-all duration-300 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Chip label={currentQuestion.topic} color="secondary" variant="outlined" />
        <Button variant="outlined" onClick={toggleAnswer}>
          {showAnswer ? 'Hide Answer' : 'Show Answer'}
        </Button>
      </div>

      <h2 className="mt-5 text-xl font-semibold leading-relaxed text-slate-900 md:text-2xl">
        {currentQuestion.text}
      </h2>

      <div className="mt-6 grid gap-3">
        {currentQuestion.option.map((option) => {
          const isSelected = selectedOption === option;
          const isCorrect = currentQuestion.answer === option;
          const showCorrectState = showAnswer && isCorrect;

          return (
            <button
              key={option}
              type="button"
              onClick={() => selectOption(option)}
              className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${
                showCorrectState
                  ? 'border-emerald-500 bg-emerald-50'
                  : isSelected
                    ? 'border-teal-600 bg-teal-50'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all ${
                  showCorrectState
                    ? 'border-emerald-500 bg-emerald-500'
                    : isSelected
                      ? 'border-teal-600 bg-teal-600'
                      : 'border-slate-300 bg-white group-hover:border-slate-400'
                }`}
              >
                {(isSelected || showCorrectState) && <span className="h-2.5 w-2.5 rounded-full bg-white" />}
              </span>
              <span className="text-sm font-medium text-slate-700 md:text-base">{option}</span>
            </button>
          );
        })}
      </div>

      {showAnswer && (
        <div className="mt-6 space-y-4">
          <Alert icon={<CheckCircleOutlineIcon fontSize="inherit" />} severity="success" className="rounded-2xl">
            Correct Answer: <strong>{currentQuestion.answer}</strong>
          </Alert>
          <Alert icon={<LightbulbOutlinedIcon fontSize="inherit" />} severity="info" className="rounded-2xl">
            {currentQuestion.explanation}
          </Alert>
        </div>
      )}
    </div>
  );
}
