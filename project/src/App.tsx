import React, { useState } from 'react';
import HomePage from './components/HomePage';
import ResumeBuilder from './components/ResumeBuilder';
import ResumeAnalyzer from './components/ResumeAnalyzer';
import { ResumeData } from './types/resume';

type View = 'home' | 'builder' | 'analyzer';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);

  const navigateTo = (view: View) => {
    setCurrentView(view);
  };

  const handleResumeGenerated = (data: ResumeData) => {
    setResumeData(data);
    // Automatically show analyzer option after resume generation
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {currentView === 'home' && (
        <HomePage 
          onNavigate={navigateTo}
          hasResumeData={!!resumeData}
        />
      )}
      {currentView === 'builder' && (
        <ResumeBuilder 
          onBack={() => navigateTo('home')}
          onResumeGenerated={handleResumeGenerated}
        />
      )}
      {currentView === 'analyzer' && (
        <ResumeAnalyzer 
          resumeData={resumeData}
          onBack={() => navigateTo('home')}
        />
      )}
    </div>
  );
}

export default App;