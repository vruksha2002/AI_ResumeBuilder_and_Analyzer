import React from 'react';

interface ResumeTemplatesProps {
  selectedTemplate: string;
  onTemplateSelect: (template: string) => void;
}

const templates = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and contemporary design with subtle colors',
    preview: 'Modern layout with header section, clean typography, and organized sections'
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Traditional corporate style with emphasis on readability',
    preview: 'Classic professional layout with standard formatting'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Eye-catching design perfect for creative industries',
    preview: 'Unique layout with creative elements and modern styling'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and elegant design focusing on content',
    preview: 'Minimalist approach with clean lines and plenty of white space'
  }
];

const ResumeTemplates: React.FC<ResumeTemplatesProps> = ({ selectedTemplate, onTemplateSelect }) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {templates.map((template) => (
        <div
          key={template.id}
          onClick={() => onTemplateSelect(template.id)}
          className={`cursor-pointer group relative bg-white rounded-xl border-2 transition-all duration-300 hover:shadow-lg ${
            selectedTemplate === template.id
              ? 'border-blue-500 shadow-lg ring-2 ring-blue-200'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          {/* Template Preview */}
          <div className="aspect-[3/4] bg-gradient-to-br from-gray-50 to-gray-100 rounded-t-xl p-4 relative overflow-hidden">
            {template.id === 'modern' && (
              <div className="space-y-2">
                <div className="h-3 bg-blue-600 rounded w-3/4"></div>
                <div className="h-2 bg-gray-300 rounded w-1/2"></div>
                <div className="h-2 bg-gray-300 rounded w-2/3"></div>
                <div className="mt-4 space-y-1">
                  <div className="h-2 bg-gray-400 rounded w-full"></div>
                  <div className="h-2 bg-gray-400 rounded w-5/6"></div>
                  <div className="h-2 bg-gray-400 rounded w-4/5"></div>
                </div>
                <div className="mt-4 space-y-1">
                  <div className="h-2 bg-green-500 rounded w-1/3"></div>
                  <div className="h-1 bg-gray-300 rounded w-full"></div>
                  <div className="h-1 bg-gray-300 rounded w-3/4"></div>
                </div>
              </div>
            )}
            {template.id === 'professional' && (
              <div className="space-y-2">
                <div className="h-3 bg-gray-800 rounded w-2/3"></div>
                <div className="h-2 bg-gray-600 rounded w-1/2"></div>
                <div className="border-b border-gray-300 my-3"></div>
                <div className="space-y-1">
                  <div className="h-2 bg-gray-500 rounded w-full"></div>
                  <div className="h-2 bg-gray-500 rounded w-4/5"></div>
                </div>
                <div className="mt-3 space-y-1">
                  <div className="h-2 bg-gray-700 rounded w-2/5"></div>
                  <div className="h-1 bg-gray-400 rounded w-full"></div>
                  <div className="h-1 bg-gray-400 rounded w-5/6"></div>
                </div>
              </div>
            )}
            {template.id === 'creative' && (
              <div className="space-y-2">
                <div className="h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded w-3/4"></div>
                <div className="h-2 bg-purple-300 rounded w-1/2"></div>
                <div className="flex space-x-2 mt-4">
                  <div className="h-8 w-8 bg-purple-200 rounded-full"></div>
                  <div className="flex-1 space-y-1">
                    <div className="h-1 bg-gray-400 rounded w-full"></div>
                    <div className="h-1 bg-gray-400 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="h-2 bg-pink-400 rounded"></div>
                  <div className="h-2 bg-purple-400 rounded"></div>
                </div>
              </div>
            )}
            {template.id === 'minimal' && (
              <div className="space-y-3">
                <div className="h-2 bg-gray-900 rounded w-1/2"></div>
                <div className="h-1 bg-gray-400 rounded w-1/3"></div>
                <div className="mt-6 space-y-2">
                  <div className="h-1 bg-gray-600 rounded w-1/4"></div>
                  <div className="h-1 bg-gray-300 rounded w-full"></div>
                  <div className="h-1 bg-gray-300 rounded w-3/4"></div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-1 bg-gray-600 rounded w-1/3"></div>
                  <div className="h-1 bg-gray-300 rounded w-full"></div>
                  <div className="h-1 bg-gray-300 rounded w-4/5"></div>
                </div>
              </div>
            )}
            
            {selectedTemplate === template.id && (
              <div className="absolute inset-0 bg-blue-500/10 rounded-t-xl flex items-center justify-center">
                <div className="bg-blue-500 text-white rounded-full p-2">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            )}
          </div>
          
          {/* Template Info */}
          <div className="p-4">
            <h3 className={`font-semibold text-lg transition-colors ${
              selectedTemplate === template.id ? 'text-blue-600' : 'text-gray-900'
            }`}>
              {template.name}
            </h3>
            <p className="text-gray-600 text-sm mt-1 leading-relaxed">
              {template.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ResumeTemplates;