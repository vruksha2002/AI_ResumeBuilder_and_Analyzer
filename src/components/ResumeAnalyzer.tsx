import React, { useState, useEffect } from 'react';
import { ArrowLeft, TrendingUp, AlertCircle, CheckCircle, ExternalLink, Play } from 'lucide-react';
import { ResumeData, AnalysisResult } from '../types/resume';
import { analyzeResume } from '../utils/resumeAnalyzer';

interface ResumeAnalyzerProps {
  resumeData: ResumeData | null;
  onBack: () => void;
}

const ResumeAnalyzer: React.FC<ResumeAnalyzerProps> = ({ resumeData, onBack }) => {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (resumeData) {
      performAnalysis();
    }
  }, [resumeData]);

  const performAnalysis = async () => {
    if (!resumeData) return;
    
    setLoading(true);
    // Simulate analysis delay for better UX
    setTimeout(() => {
      const result = analyzeResume(resumeData);
      setAnalysis(result);
      setLoading(false);
    }, 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBackground = (score: number) => {
    if (score >= 80) return 'from-green-500 to-emerald-500';
    if (score >= 60) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  if (!resumeData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Resume Data Found</h2>
          <p className="text-gray-600 mb-6">Please create a resume first before analyzing.</p>
          <button
            onClick={onBack}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back</span>
              </button>
              <h1 className="text-2xl font-bold text-gray-900">Resume Analyzer</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Analyzing Your Resume</h3>
              <p className="text-gray-600">Processing keywords, formatting, and ATS compatibility...</p>
            </div>
          </div>
        ) : analysis ? (
          <div className="space-y-8">
            {/* ATS Score Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">ATS Compatibility Score</h2>
                <div className="relative w-48 h-48 mx-auto mb-6">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${(analysis.atsScore / 100) * 283} 283`}
                      className="transition-all duration-1000 ease-out"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" className={`${getScoreBackground(analysis.atsScore).split(' ')[0].replace('from-', 'stop-')}`} />
                        <stop offset="100%" className={`${getScoreBackground(analysis.atsScore).split(' ')[1].replace('to-', 'stop-')}`} />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className={`text-4xl font-bold ${getScoreColor(analysis.atsScore)}`}>
                        {analysis.atsScore}
                      </div>
                      <div className="text-gray-500 text-sm">out of 100</div>
                    </div>
                  </div>
                </div>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Your resume has been analyzed for ATS compatibility, keyword optimization, and formatting best practices.
                </p>
              </div>
            </div>

            {/* Strengths and Improvements */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Strengths */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Strengths</h3>
                </div>
                <div className="space-y-3">
                  {analysis.strengths.map((strength, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="bg-green-500 rounded-full p-1 mt-1">
                        <CheckCircle className="h-3 w-3 text-white" />
                      </div>
                      <p className="text-gray-700 leading-relaxed">{strength}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Areas for Improvement */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Areas for Improvement</h3>
                </div>
                <div className="space-y-3">
                  {analysis.improvements.map((improvement, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="bg-orange-500 rounded-full p-1 mt-1">
                        <AlertCircle className="h-3 w-3 text-white" />
                      </div>
                      <p className="text-gray-700 leading-relaxed">{improvement}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Missing Skills */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Skills Gap Analysis</h3>
              </div>
              {analysis.missingSkills.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {analysis.missingSkills.map((skill, index) => (
                    <div key={index} className="bg-blue-50 rounded-lg p-4 text-center">
                      <div className="text-blue-600 font-semibold">{skill}</div>
                      <div className="text-blue-500 text-sm mt-1">Consider adding</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">Great! No major skill gaps identified for your target roles.</p>
              )}
            </div>

            {/* Course Recommendations */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Play className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Recommended Learning Resources</h3>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {analysis.recommendations.map((course, index) => (
                  <div key={index} className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300 group">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="bg-red-600 p-2 rounded-lg">
                        <Play className="h-4 w-4 text-white" />
                      </div>
                      <div className="text-sm font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {course.skill}
                      </div>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {course.title}
                    </h4>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {course.description}
                    </p>
                    <a
                      href={course.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Items */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-white p-8">
              <h3 className="text-2xl font-bold mb-4">Next Steps</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Immediate Actions:</h4>
                  <ul className="space-y-2 text-blue-100">
                    <li>• Update your resume with suggested improvements</li>
                    <li>• Add missing keywords relevant to your target roles</li>
                    <li>• Optimize formatting for better ATS parsing</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Long-term Development:</h4>
                  <ul className="space-y-2 text-blue-100">
                    <li>• Complete recommended skill-building courses</li>
                    <li>• Update your LinkedIn profile with new skills</li>
                    <li>• Consider additional certifications in your field</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default ResumeAnalyzer;