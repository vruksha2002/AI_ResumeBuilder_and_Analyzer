# Resume Builder & Analyzer

A modern web application for building professional resumes and analyzing them for ATS compatibility.

## Features

- 🎨 **Template Selection**: Choose from 4 beautiful resume templates
- 📝 **Resume Builder**: Comprehensive form with all professional sections
- 📄 **PDF Generation**: Download your resume as a professional PDF
- 🔍 **Resume Analyzer**: Get ATS compatibility scores and improvement suggestions
- 📚 **Course Recommendations**: Personalized YouTube course suggestions based on skill gaps
- 📱 **Responsive Design**: Works perfectly on all devices

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **PDF Generation**: jsPDF
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd resume-builder-analyzer
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # React components
│   ├── HomePage.tsx     # Landing page
│   ├── ResumeBuilder.tsx # Resume creation form
│   ├── ResumeTemplates.tsx # Template selector
│   └── ResumeAnalyzer.tsx # Resume analysis
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
│   ├── pdfGenerator.ts # PDF generation logic
│   └── resumeAnalyzer.ts # Resume analysis logic
└── App.tsx             # Main application component
```

## Usage

1. **Create Resume**: Choose a template and fill in your details
2. **Generate PDF**: Download your professional resume
3. **Analyze Resume**: Get ATS scores and improvement suggestions
4. **Learn Skills**: Follow recommended courses to improve your profile

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.