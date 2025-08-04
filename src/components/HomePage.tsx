import React from 'react';
import { FileText, Search, Sparkles, TrendingUp } from 'lucide-react';

interface HomePageProps {
  onNavigate: (view: 'builder' | 'analyzer') => void;
  hasResumeData: boolean;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate, hasResumeData }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-xl">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Resume Builder & Analyzer
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Build Your Perfect
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent block">
              Resume
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Create professional resumes with our intelligent builder, analyze your ATS score, 
            and get personalized course recommendations to boost your career.
          </p>
        </div>

        {/* Main Action Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {/* Resume Builder Card */}
          <div 
            onClick={() => onNavigate('builder')}
            className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 group-hover:from-blue-500/10 group-hover:to-indigo-500/10 transition-all duration-300"></div>
            <div className="relative p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <Sparkles className="h-6 w-6 text-blue-400 group-hover:text-blue-500 transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Create Resume</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Choose from professional templates, fill in your details, and generate a 
                stunning PDF resume in minutes.
              </p>
              <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                Start Building
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
              </div>
            </div>
          </div>

          {/* Resume Analyzer Card */}
          <div 
            onClick={() => onNavigate('analyzer')}
            className={`group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden ${!hasResumeData ? 'opacity-75' : ''}`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 group-hover:from-green-500/10 group-hover:to-emerald-500/10 transition-all duration-300"></div>
            <div className="relative p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Search className="h-8 w-8 text-white" />
                </div>
                <TrendingUp className="h-6 w-6 text-green-400 group-hover:text-green-500 transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Analyze Resume</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Get your ATS compatibility score, identify missing skills, and receive 
                personalized learning recommendations.
              </p>
              <div className="flex items-center text-green-600 font-semibold group-hover:text-green-700 transition-colors duration-300">
                {hasResumeData ? 'Analyze Now' : 'Build Resume First'}
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
              </div>
            </div>
            {!hasResumeData && (
              <div className="absolute inset-0 bg-gray-500/20 backdrop-blur-[1px] rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2">
                    <p className="text-sm font-medium text-gray-700">Create a resume first</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="text-center">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-lg inline-block mb-4">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Professional Templates</h3>
              <p className="text-gray-600">Choose from multiple carefully designed resume templates</p>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-lg inline-block mb-4">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">ATS Optimization</h3>
              <p className="text-gray-600">Get scored on ATS compatibility and keyword optimization</p>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-to-r from-green-500 to-teal-500 p-3 rounded-lg inline-block mb-4">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Smart Recommendations</h3>
              <p className="text-gray-600">Receive personalized course suggestions to improve your skills</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;