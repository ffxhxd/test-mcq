import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PracticePage from './pages/PracticePage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PracticePage />} />
    </Routes>
  );
}
