'use client';

import React, { useState } from 'react';
import { useCourseContext } from '@/context/CourseContext';
import {
  UserCheck,
  BookOpen,
  Users,
  Upload,
  FileText,
  Video,
  Award,
  CheckCircle2,
  XCircle,
  Plus,
  Edit,
  Send,
  Calendar,
  Sparkles,
  FileType,
  Link as LinkIcon,
} from 'lucide-react';

const YoutubeIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

export default function InstructorHubPage() {
  const {
    currentInstructor,
    courses,
    enrollments,
    markAttendance,
    gradeStudentAssignment,
    editCourse,
    role,
  } = useCourseContext();

  const [activeTab, setActiveTab] = useState<'profile' | 'courses' | 'students' | 'attendance' | 'upload' | 'grading'>('upload');

  // Extended Upload Video & PDF Material form state
  const [targetCourseId, setTargetCourseId] = useState(courses[0]?.courseId || 'C101');
  const [materialType, setMaterialType] = useState<'video' | 'pdf' | 'both'>('both');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteDuration, setNoteDuration] = useState('45 mins');
  const [videoUrl, setVideoUrl] = useState('https://www.youtube.com/watch?v=_uQrJ0TkZlc');
  const [pdfUrl, setPdfUrl] = useState('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf');
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Grade student form state
  const [gradingEnrollmentId, setGradingEnrollmentId] = useState(enrollments[0]?.enrollmentId || '');
  const [gradingMarks, setGradingMarks] = useState(90);
  const [gradingFeedback, setGradingFeedback] = useState('Great OOP logic structure!');
  const [gradeSuccess, setGradeSuccess] = useState(false);

  const assignedCourses = courses.filter((c) =>
    currentInstructor?.assignedCourseIds.includes(c.courseId) || true
  );

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle) return;
    const courseObj = courses.find((c) => c.courseId === targetCourseId);
    if (courseObj) {
      const newSyllabusItem = {
        id: `L-${Date.now()}`,
        title: noteTitle,
        duration: noteDuration,
        videoUrl: materialType === 'pdf' ? undefined : videoUrl || 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
        pdfUrl: materialType === 'video' ? undefined : pdfUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      };

      const newSyllabus = [...courseObj.syllabi, newSyllabusItem];
      editCourse(targetCourseId, { syllabi: newSyllabus });
      setUploadSuccess(true);
      setNoteTitle('');
      setTimeout(() => setUploadSuccess(false), 4000);
    }
  };

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradingEnrollmentId) return;
    gradeStudentAssignment(gradingEnrollmentId, 'A1', gradingMarks, gradingFeedback);
    setGradeSuccess(true);
    setTimeout(() => setGradeSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20">
              <UserCheck className="w-4 h-4" /> Instructor Management Portal
            </div>
            <h1 className="text-3xl font-extrabold text-white">
              Instructor Hub: {currentInstructor?.name || 'Dr. John Smith'}
            </h1>
            <p className="text-xs text-slate-400">
              Specialization: <strong className="text-indigo-300">{currentInstructor?.specialization || 'Python & Data Science'}</strong> • {currentInstructor?.email}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('upload')}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all"
            >
              <Upload className="w-4 h-4" /> Upload Video & PDF Material
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-800 gap-2 overflow-x-auto pb-1">
          {[
            { id: 'upload', label: 'Upload Video & PDF Notes', icon: Upload },
            { id: 'students', label: 'Student Directory', icon: Users },
            { id: 'attendance', label: 'Attendance Tracking', icon: Calendar },
            { id: 'courses', label: 'Assigned Courses', icon: BookOpen },
            { id: 'grading', label: 'Grade Assignments', icon: Award },
            { id: 'profile', label: 'Instructor Profile', icon: UserCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 text-xs font-bold rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
                  active
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: Upload Video & PDF Materials (Dedicated Studio) */}
        {activeTab === 'upload' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Upload className="w-5 h-5 text-indigo-400" /> Upload Course Material Studio
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Add new YouTube video lectures or PDF study notes directly into student LMS course players.
                  </p>
                </div>
              </div>

              {uploadSuccess && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-2xl text-xs flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <span className="font-bold block">Material Published Successfully!</span>
                    <span className="text-[11px] text-slate-300">
                      The video lecture / PDF document is now available to all enrolled students in the LMS.
                    </span>
                  </div>
                </div>
              )}

              <form onSubmit={handleAddMaterial} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Select Target Course</label>
                  <select
                    value={targetCourseId}
                    onChange={(e) => setTargetCourseId(e.target.value)}
                    className="w-full bg-slate-800 text-xs text-slate-100 px-4 py-2.5 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
                  >
                    {courses.map((c) => (
                      <option key={c.courseId} value={c.courseId}>
                        {c.courseId} - {c.courseName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Material Type</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'video', label: 'Video Lecture', icon: Video },
                      { id: 'pdf', label: 'PDF Document', icon: FileText },
                      { id: 'both', label: 'Video + PDF Package', icon: FileType },
                    ].map((type) => {
                      const Icon = type.icon;
                      const isSelected = materialType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setMaterialType(type.id as any)}
                          className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                            isSelected
                              ? 'border-indigo-500 bg-indigo-500/15 text-indigo-300 font-bold'
                              : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="text-xs">{type.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Module / Lecture Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chapter 4: Object-Oriented Programming (OOP) Deep Dive"
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    className="w-full bg-slate-800 text-xs text-slate-100 placeholder-slate-500 px-4 py-2.5 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(materialType === 'video' || materialType === 'both') && (
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-300">
                        YouTube Link / Video Stream URL
                      </label>
                      <div className="relative">
                        <input
                          type="url"
                          placeholder="https://www.youtube.com/watch?v=_uQrJ0TkZlc"
                          value={videoUrl}
                          onChange={(e) => setVideoUrl(e.target.value)}
                          className="w-full bg-slate-800 text-xs text-slate-100 placeholder-slate-500 pl-9 pr-3 py-2.5 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
                        />
                        <Video className="w-4 h-4 text-rose-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="text-[10px] text-slate-500 self-center">Presets:</span>
                        <button
                          type="button"
                          onClick={() => setVideoUrl('https://www.youtube.com/watch?v=_uQrJ0TkZlc')}
                          className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-rose-400 rounded text-[10px] font-bold border border-slate-700 flex items-center gap-1"
                        >
                          <YoutubeIcon className="w-3 h-3" /> Python
                        </button>
                        <button
                          type="button"
                          onClick={() => setVideoUrl('https://www.youtube.com/watch?v=nu_pCVPKzTk')}
                          className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-rose-400 rounded text-[10px] font-bold border border-slate-700 flex items-center gap-1"
                        >
                          <YoutubeIcon className="w-3 h-3" /> React/Next.js
                        </button>
                      </div>
                    </div>
                  )}

                  {(materialType === 'pdf' || materialType === 'both') && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        PDF Resource Link / Document URL
                      </label>
                      <div className="relative">
                        <input
                          type="url"
                          placeholder="https://example.com/notes.pdf"
                          value={pdfUrl}
                          onChange={(e) => setPdfUrl(e.target.value)}
                          className="w-full bg-slate-800 text-xs text-slate-100 placeholder-slate-500 pl-9 pr-3 py-2.5 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
                        />
                        <FileText className="w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Estimated Duration</label>
                    <input
                      type="text"
                      placeholder="e.g. 45 mins"
                      value={noteDuration}
                      onChange={(e) => setNoteDuration(e.target.value)}
                      className="w-full bg-slate-800 text-xs text-slate-100 px-4 py-2.5 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" /> Publish Material to Course LMS
                </button>
              </form>
            </div>

            {/* Sidebar Preview of Course Syllabi */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
              <h4 className="font-bold text-white text-sm">Course Syllabus Overview</h4>
              {(() => {
                const targetCourse = courses.find((c) => c.courseId === targetCourseId);
                return (
                  <div className="space-y-2">
                    <div className="text-xs text-indigo-400 font-semibold">{targetCourse?.courseName}</div>
                    <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                      {targetCourse?.syllabi.map((s, idx) => (
                        <div key={s.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-1">
                          <div className="font-semibold text-white flex items-center justify-between">
                            <span>{s.title}</span>
                            <span className="text-[10px] text-slate-500">{s.duration}</span>
                          </div>
                          <div className="flex gap-2 text-[10px]">
                            {s.videoUrl && (
                              <span className="text-rose-400 flex items-center gap-1">
                                <YoutubeIcon className="w-3 h-3" /> Video Included
                              </span>
                            )}
                            {s.pdfUrl && (
                              <span className="text-emerald-400 flex items-center gap-1">
                                <FileText className="w-3 h-3" /> PDF Notes
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* TAB 2: Student Directory */}
        {activeTab === 'students' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Enrolled Student Directory</h3>
            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase font-bold tracking-wider">
                  <tr>
                    <th className="py-3.5 px-5">Student Name & ID</th>
                    <th className="py-3.5 px-5">Course Enrolled</th>
                    <th className="py-3.5 px-5">Enrollment Date</th>
                    <th className="py-3.5 px-5">Progress %</th>
                    <th className="py-3.5 px-5">Payment Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {enrollments.map((enr) => (
                    <tr key={enr.enrollmentId} className="hover:bg-slate-800/40">
                      <td className="py-3.5 px-5">
                        <div className="font-bold text-white">{enr.studentName}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{enr.studentId} • {enr.studentEmail}</div>
                      </td>
                      <td className="py-3.5 px-5 font-semibold text-indigo-300">{enr.courseName}</td>
                      <td className="py-3.5 px-5 text-slate-400">{enr.enrollmentDate}</td>
                      <td className="py-3.5 px-5 font-bold text-emerald-400">{enr.progressPercentage}%</td>
                      <td className="py-3.5 px-5 font-bold text-emerald-400">{enr.paymentStatus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: Attendance Tracking */}
        {activeTab === 'attendance' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Live Class Attendance Management</h3>
            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase font-bold tracking-wider">
                  <tr>
                    <th className="py-3.5 px-5">Student</th>
                    <th className="py-3.5 px-5">Course</th>
                    <th className="py-3.5 px-5">Today Date</th>
                    <th className="py-3.5 px-5">Attendance Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {enrollments.map((enr) => (
                    <tr key={enr.enrollmentId}>
                      <td className="py-3.5 px-5 font-bold text-white">{enr.studentName}</td>
                      <td className="py-3.5 px-5 text-indigo-300">{enr.courseName}</td>
                      <td className="py-3.5 px-5 text-slate-400">2026-07-29</td>
                      <td className="py-3.5 px-5 flex items-center gap-2">
                        <button
                          onClick={() => markAttendance(enr.enrollmentId, '2026-07-29', 'Present')}
                          className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 font-bold text-[11px] flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Mark Present
                        </button>
                        <button
                          onClick={() => markAttendance(enr.enrollmentId, '2026-07-29', 'Absent')}
                          className="px-3 py-1 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20 font-bold text-[11px] flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Mark Absent
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: Assigned Courses */}
        {activeTab === 'courses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {assignedCourses.map((c) => (
              <div key={c.courseId} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded">
                    {c.courseId}
                  </span>
                  <span className="text-xs font-bold text-emerald-400">₹{c.fee}</span>
                </div>
                <h4 className="font-extrabold text-white text-base">{c.courseName}</h4>
                <p className="text-xs text-slate-400">{c.description}</p>
                <div className="text-xs text-slate-500 pt-2 border-t border-slate-800 flex justify-between items-center">
                  <span>Total Syllabi Modules: {c.syllabi.length}</span>
                  <button
                    onClick={() => {
                      setTargetCourseId(c.courseId);
                      setActiveTab('upload');
                    }}
                    className="text-xs font-bold text-indigo-400 hover:underline"
                  >
                    + Add Video / PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: Grade Students */}
        {activeTab === 'grading' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-xl space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" /> Grade Student Assignment
            </h3>

            {gradeSuccess && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Marks & Feedback successfully awarded!
              </div>
            )}

            <form onSubmit={handleGradeSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Select Enrollment</label>
                <select
                  value={gradingEnrollmentId}
                  onChange={(e) => setGradingEnrollmentId(e.target.value)}
                  className="w-full bg-slate-800 text-xs text-slate-100 px-4 py-2.5 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
                >
                  {enrollments.map((enr) => (
                    <option key={enr.enrollmentId} value={enr.enrollmentId}>
                      {enr.enrollmentId} - {enr.studentName} ({enr.courseName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Award Marks (out of 100)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={gradingMarks}
                  onChange={(e) => setGradingMarks(Number(e.target.value))}
                  className="w-full bg-slate-800 text-xs text-slate-100 px-4 py-2.5 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Instructor Feedback</label>
                <textarea
                  rows={3}
                  value={gradingFeedback}
                  onChange={(e) => setGradingFeedback(e.target.value)}
                  className="w-full bg-slate-800 text-xs text-slate-100 px-4 py-2.5 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl transition-all shadow-lg shadow-amber-500/20"
              >
                Save Grade & Feedback
              </button>
            </form>
          </div>
        )}

        {/* TAB 6: Instructor Profile */}
        {activeTab === 'profile' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-xl space-y-4">
            <h3 className="text-xl font-bold text-white">Instructor Profile Summary</h3>
            <div className="text-xs space-y-2 text-slate-300">
              <div>Name: <strong className="text-white">{currentInstructor?.name}</strong></div>
              <div>Email: <strong className="text-white">{currentInstructor?.email}</strong></div>
              <div>Specialization: <strong className="text-indigo-300">{currentInstructor?.specialization}</strong></div>
              <div>Bio: <p className="text-slate-400 mt-1 leading-relaxed">{currentInstructor?.bio}</p></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
