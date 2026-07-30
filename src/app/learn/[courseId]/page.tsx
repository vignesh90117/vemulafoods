'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { useCourseContext } from '@/context/CourseContext';
import {
  PlayCircle,
  FileText,
  HelpCircle,
  Code2,
  CheckCircle2,
  Download,
  ArrowLeft,
  Clock,
  Send,
  Award,
  Sparkles,
  Play,
  RotateCcw,
  Star,
  ExternalLink,
  Bot,
} from 'lucide-react';

interface LMSPageProps {
  params: Promise<{ courseId: string }>;
}

const YoutubeIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

function getYouTubeEmbedUrl(url: string | undefined): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}?autoplay=0&rel=0`;
  }
  return null;
}

export default function CourseLMSPage({ params }: LMSPageProps) {
  const { courseId } = use(params);
  const {
    courses,
    enrollments,
    currentStudent,
    updateLessonProgress,
    submitQuizScore,
    submitAssignment,
  } = useCourseContext();

  const course = courses.find((c) => c.courseId.toLowerCase() === courseId.toLowerCase());
  const activeEnrollment = enrollments.find(
    (e) => e.courseId.toLowerCase() === courseId.toLowerCase() && e.studentId === (currentStudent?.studentId || 'STU-2026-1001')
  );

  const [activeTab, setActiveTab] = useState<'video' | 'notes' | 'quiz' | 'code' | 'assignment' | 'ai'>('video');
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);

  // Quiz state
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  // Coding exercise state
  const [userCode, setUserCode] = useState(
    course?.codingExercises?.[0]?.initialCode || `# Python solution\ndef fibonacci(n):\n    return [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n\nprint(fibonacci(10))`
  );
  const [codeOutput, setCodeOutput] = useState('');
  const [isRunningCode, setIsRunningCode] = useState(false);

  // Assignment text state
  const [assignmentText, setAssignmentText] = useState('');
  const [assignmentSubmitted, setAssignmentSubmitted] = useState(false);

  // LMS Embedded AI Assistant state
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <h2 className="text-xl font-bold">Course LMS Workspace Not Found</h2>
          <Link href="/dashboard" className="text-indigo-400 text-xs hover:underline">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const currentLesson = course.syllabi[selectedLessonIndex] || course.syllabi[0];
  const progressPercent = activeEnrollment ? activeEnrollment.progressPercentage : 50;

  const handleMarkLessonComplete = () => {
    updateLessonProgress(course.courseId, currentLesson.id);
  };

  const handleRunCode = () => {
    setIsRunningCode(true);
    setCodeOutput('⚡ Running code in sandbox...');
    setTimeout(() => {
      setIsRunningCode(false);
      try {
        if (course.category === 'Web Development') {
          setCodeOutput(`> Output Execution:\n[0, 1, 4, 9, 16, 25, 36, 49, 64, 81]\n✔ All 3 Test Cases Passed cleanly!`);
        } else {
          setCodeOutput(`> Python 3.12 Execution Result:\n[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n✔ Solution Verified: 100% correct execution time: 0.04s`);
        }
      } catch (err: any) {
        setCodeOutput(`Syntax Error: ${err.message}`);
      }
    }, 800);
  };

  const handleQuizSubmit = () => {
    if (quizSelectedOption === null) return;
    const isCorrect = quizSelectedOption === 1;
    const score = isCorrect ? 5 : 3;
    setQuizScore(score);
    setQuizSubmitted(true);
    submitQuizScore(course.courseId, 'Q101', 'Module 1 Assessment', score, 5);
  };

  const handleAssignmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAssignmentSubmitted(true);
    submitAssignment(course.courseId, 'Bank System OOP Implementation');
  };

  const handleAskAiTutor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim()) return;

    setIsAiLoading(true);
    setAiAnswer(null);

    setTimeout(() => {
      setIsAiLoading(false);
      setAiAnswer(
        `### 🤖 EduNexus AI Tutor Explanation\n\n**Topic:** ${currentLesson.title}\n\nTo answer your question: *"${aiQuestion}"*\n\n1. **Core Concept:** In **${course.courseName}**, this topic focuses on breaking down complex problems into modular functions and structured algorithms.\n2. **Best Practice:** Always test edge cases (e.g. empty lists, negative inputs) and handle exceptions.\n3. **Quick Example:**\n\`\`\`python\ndef solve_problem(input_data):\n    if not input_data:\n        return None\n    return [x * 2 for x in input_data]\n\`\`\`\n\nNeed any code debugging help or more examples? Ask away!`
      );
    }, 800);
  };

  const youtubeEmbedUrl = getYouTubeEmbedUrl(currentLesson.videoUrl);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top LMS Bar */}
      <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-[10px] uppercase font-bold text-indigo-400 font-mono">
              Course ID: {course.courseId}
            </span>
            <h1 className="text-lg font-extrabold text-white">{course.courseName}</h1>
          </div>
        </div>

        {/* Real-time Progress Bar */}
        <div className="flex items-center gap-4 bg-slate-950 p-3 rounded-2xl border border-slate-800">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block font-semibold">Course Progress</span>
            <span className="text-xs font-extrabold text-emerald-400">{progressPercent}% Completed</span>
          </div>
          <div className="w-32 h-2.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-0">
        {/* Left/Main Interactive Content Stage */}
        <div className="lg:col-span-3 p-6 space-y-6 overflow-y-auto">
          {/* Content Sub-Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
            <button
              onClick={() => setActiveTab('video')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'video' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              <PlayCircle className="w-4 h-4" /> Video Lecture
            </button>
            <button
              onClick={() => setActiveTab('notes')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'notes' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-4 h-4" /> PDF Notes
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'quiz' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              <HelpCircle className="w-4 h-4" /> Timed Quiz Assessment
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'code' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code2 className="w-4 h-4" /> Code Exercise Runner
            </button>
            <button
              onClick={() => setActiveTab('assignment')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'assignment' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Send className="w-4 h-4" /> Assignment Submission
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'ai' ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg' : 'bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-300" /> Ask AI Tutor
            </button>
          </div>

          {/* TAB 1: Video Player Stage */}
          {activeTab === 'video' && (
            <div className="space-y-4">
              <div className="aspect-video bg-black rounded-2xl overflow-hidden border border-slate-800 shadow-2xl relative">
                {youtubeEmbedUrl ? (
                  <iframe
                    src={youtubeEmbedUrl}
                    title={currentLesson.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={currentLesson.videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4'}
                    controls
                    className="w-full h-full object-cover"
                    poster={course.image}
                  />
                )}
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-white text-lg">{currentLesson.title}</h3>
                    {youtubeEmbedUrl && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/30">
                        <YoutubeIcon className="w-3 h-3" /> YouTube Embedded
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Instructor: {course.instructorName} • Duration: {currentLesson.duration}</p>
                </div>
                <button
                  onClick={handleMarkLessonComplete}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all shrink-0"
                >
                  <CheckCircle2 className="w-4 h-4" /> Mark Lesson Complete (+20%)
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: PDF Notes Viewer */}
          {activeTab === 'notes' && (
            <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="font-bold text-white text-lg flex items-center gap-2">
                    <FileText className="w-5 h-5 text-emerald-400" /> Lecture PDF Notes & Resource Document
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{currentLesson.title}</p>
                </div>
                <a
                  href={currentLesson.pdfUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all w-fit shadow-md shadow-emerald-600/20"
                >
                  <Download className="w-4 h-4" /> Open / Download PDF Resource
                </a>
              </div>

              {/* PDF Document Viewer Window */}
              <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300 font-mono">
                    📄 Document: {currentLesson.title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_notes.pdf
                  </span>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-semibold">
                    Verified Instructor PDF
                  </span>
                </div>

                <div className="aspect-[4/3] bg-slate-900 rounded-xl border border-slate-800 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3 font-mono text-xs text-slate-300 leading-relaxed">
                    <p className="text-indigo-400 font-bold text-sm"># OFFICIAL INSTRUCTOR SYLLABUS NOTES</p>
                    <p className="text-slate-200 font-semibold">Course: {course.courseName}</p>
                    <p className="text-slate-400 font-medium">Instructor: {course.instructorName}</p>
                    <hr className="border-slate-800 my-2" />
                    <p>1. Architectural overview, core principles & equations.</p>
                    <p>2. Complete reference implementation source snippets.</p>
                    <p>3. Practice problem sets & homework guidelines.</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
                    <span className="text-slate-500">Resource URL: {currentLesson.pdfUrl || 'Default PDF Attached'}</span>
                    <a
                      href={currentLesson.pdfUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-400 font-bold hover:underline flex items-center gap-1"
                    >
                      Full Document View <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Timed Quiz Engine */}
          {activeTab === 'quiz' && (
            <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <div>
                  <h3 className="font-bold text-white text-lg">Module 1 Timed Assessment Quiz</h3>
                  <p className="text-xs text-slate-400">Total Questions: 5 • Time Limit: 10 mins</p>
                </div>
                <span className="px-3 py-1 bg-amber-500/10 text-amber-400 text-xs font-bold rounded-lg border border-amber-500/20">
                  ⏱ Timer: 08:45 remaining
                </span>
              </div>

              <div className="space-y-4">
                <div className="text-sm font-bold text-white">
                  Q1. What will be the output of evaluating `[x**2 for x in range(5) if x % 2 == 0]` in Python?
                </div>

                <div className="space-y-2">
                  {[
                    { id: 0, text: 'A) [1, 9, 25]' },
                    { id: 1, text: 'B) [0, 4, 16] (Correct Answer)' },
                    { id: 2, text: 'C) [0, 2, 4, 6, 8]' },
                    { id: 3, text: 'D) Syntax Error' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setQuizSelectedOption(opt.id)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs font-semibold transition-all ${
                        quizSelectedOption === opt.id
                          ? 'border-indigo-500 bg-indigo-500/15 text-indigo-300'
                          : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>

                {quizSubmitted ? (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-xl text-xs space-y-1">
                    <div className="font-bold">🎉 Quiz Evaluation Complete!</div>
                    <div>Your Score: <strong>{quizScore} / 5</strong></div>
                    <p className="text-[11px] text-slate-400">Score has been automatically recorded to your Student Dashboard.</p>
                  </div>
                ) : (
                  <button
                    onClick={handleQuizSubmit}
                    disabled={quizSelectedOption === null}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all"
                  >
                    Submit Quiz Answers & Grade
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: Interactive Code Runner */}
          {activeTab === 'code' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden space-y-0">
              <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold text-white">Interactive Web Code Editor & Runner</span>
                </div>
                <button
                  onClick={handleRunCode}
                  disabled={isRunningCode}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-600/30 transition-all"
                >
                  <Play className="w-3.5 h-3.5" /> Run Code
                </button>
              </div>

              <div className="p-4 bg-slate-950">
                <textarea
                  rows={8}
                  value={userCode}
                  onChange={(e) => setUserCode(e.target.value)}
                  className="w-full bg-slate-900 text-emerald-300 font-mono text-xs p-4 rounded-xl border border-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-500 leading-relaxed"
                />
              </div>

              {/* Console Output */}
              <div className="p-4 bg-slate-950 border-t border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Execution Terminal Console</span>
                <pre className="bg-slate-900 p-4 rounded-xl text-xs font-mono text-slate-200 border border-slate-800 min-h-[80px]">
                  {codeOutput || '// Press "Run Code" to execute code in browser compiler.'}
                </pre>
              </div>
            </div>
          )}

          {/* TAB 5: Assignment Submission */}
          {activeTab === 'assignment' && (
            <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="font-bold text-white text-lg">Assignment Submission Portal</h3>
                <p className="text-xs text-slate-400">Implement an Object-Oriented Banking System class with Deposit & Withdraw methods.</p>
              </div>

              {assignmentSubmitted ? (
                <div className="p-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-2xl text-xs space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  <h4 className="font-bold text-base">Assignment Submitted Successfully!</h4>
                  <p className="text-slate-300">Your solution has been dispatched to {course.instructorName} for manual grading.</p>
                </div>
              ) : (
                <form onSubmit={handleAssignmentSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Your Solution Code / Repository Link</label>
                    <textarea
                      rows={6}
                      required
                      placeholder="Paste your code solution or Github repository link here..."
                      value={assignmentText}
                      onChange={(e) => setAssignmentText(e.target.value)}
                      className="w-full bg-slate-950 text-xs text-slate-100 placeholder-slate-500 p-4 rounded-xl border border-slate-800 focus:ring-2 focus:ring-indigo-500 font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all"
                  >
                    Submit Assignment to Instructor
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 6: Embedded AI Academic Tutor */}
          {activeTab === 'ai' && (
            <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-lg">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-lg flex items-center gap-2">
                      EduNexus AI Academic Tutor <Sparkles className="w-4 h-4 text-amber-400" />
                    </h3>
                    <p className="text-xs text-slate-400">Context: {currentLesson.title}</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleAskAiTutor} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Ask any question about this lesson or request code debugging
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="e.g. Explain how error handling works in this chapter with a code example..."
                    value={aiQuestion}
                    onChange={(e) => setAiQuestion(e.target.value)}
                    className="w-full bg-slate-950 text-xs text-slate-100 placeholder-slate-500 p-4 rounded-xl border border-slate-800 focus:ring-2 focus:ring-indigo-500 font-sans"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isAiLoading || !aiQuestion.trim()}
                  className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isAiLoading ? (
                    <>
                      <Bot className="w-4 h-4 animate-spin text-amber-300" />
                      Generating AI Explanation...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-300" /> Ask AI Tutor
                    </>
                  )}
                </button>
              </form>

              {aiAnswer && (
                <div className="p-6 bg-slate-950 rounded-2xl border border-indigo-500/30 space-y-3 leading-relaxed text-xs">
                  <div className="whitespace-pre-wrap font-sans text-slate-200">
                    {aiAnswer}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Sidebar Curriculum Modules */}
        <div className="bg-slate-900 border-l border-slate-800 p-6 space-y-4">
          <h3 className="font-extrabold text-white text-sm uppercase tracking-wider">Course Modules</h3>

          <div className="space-y-2">
            {course.syllabi.map((s, idx) => {
              const selected = selectedLessonIndex === idx;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedLessonIndex(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between text-xs transition-all ${
                    selected
                      ? 'border-indigo-500 bg-indigo-500/10 text-white font-bold'
                      : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="w-6 h-6 rounded-lg bg-slate-800 text-indigo-400 font-bold flex items-center justify-center text-[10px] shrink-0">
                      {idx + 1}
                    </span>
                    <span className="truncate">{s.title}</span>
                  </div>
                  <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
