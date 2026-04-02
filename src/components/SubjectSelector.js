import React from 'react';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useQuiz } from '../context/QuizContext';

export default function SubjectSelector() {
  const { subjects, selectedSubject, selectSubject } = useQuiz();

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-5 shadow-soft backdrop-blur-sm">
      <FormControl fullWidth>
        <InputLabel id="subject-select-label">Subject</InputLabel>
        <Select
          labelId="subject-select-label"
          value={selectedSubject}
          label="Subject"
          onChange={(event) => selectSubject(event.target.value)}
          className="bg-white"
        >
          <MenuItem value="">-- Select Subject --</MenuItem>
          {subjects.map((subject) => (
            <MenuItem key={subject} value={subject}>
              {subject}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
