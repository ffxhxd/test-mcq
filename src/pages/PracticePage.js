import React from 'react';
import Header from '../components/Header';
import SubjectSelector from '../components/SubjectSelector';
import StatsBar from '../components/StatsBar';
import QuestionCard from '../components/QuestionCard';
import NavigationControls from '../components/NavigationControls';

export default function PracticePage() {
  return (
    <main className="min-h-screen px-4 py-6 md:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <Header />
        <SubjectSelector />
        <StatsBar />
        <QuestionCard />
        <NavigationControls />
      </div>
    </main>
  );
}
