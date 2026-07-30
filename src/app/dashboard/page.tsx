'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCourseContext } from '@/context/CourseContext';
import CertificateModal from '@/components/certificate/CertificateModal';
import { Certificate } from '@/data/mockData';
import {
  LayoutDashboard,
  User,
  BookOpen,
  Award,
  Bell,
  Calendar,
  LogOut,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

export default function StudentDashboardPage() {
  const {
    currentStudent,
    enrollments,
    certificates,
    notifications,
    logout,
    role,
  } = useCourseContext();

  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'certificates' | 'profile' | 'notifications'>('overview');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const studentEnrollments = enrollments.filter((e) => e.studentId === (currentStudent?.studentId || 'STU-2026-1001'));
  const studentCerts = certificates.filter((c) => c.studentId === (currentStudent?.studentId || 'STU-2026-1001'));

  const overallAvgProgress =
    studentEnrollments.length > 0
      ? Math.round(
          studentEnrollments.reduce((acc, curr) => acc + curr.progressPercentage, 0) /
            studentEnrollments.length
        )
      : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <CertificateModal
        certificate={selectedCert}
        isOpen={!!selectedCert}
        onClose={() => setSelectedCert(null)}
      />

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Welcome Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
              <Sparkles className="w-3.5 h-3.5" /> Student Portal Active
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Welcome back, {currentStudent?.name || 'Vignesh Kumar'}! 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Student ID: <strong className="font-mono text-indigo-300">{currentStudent?.studentId || 'STU-2026-1001'}</strong> • {currentStudent?.email}
            </p>
          </div>

          <div className="flex items-center gap-3 relative z-10 shrink-0">
            <Link
              href="/courses"
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all"
            >
              Browse New Courses <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Enrolled Courses</span>
            <div className="text-2xl font-extrabold text-white">{studentEnrollments.length}</div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Certificates Earned</span>
            <div className="text-2xl font-extrabold text-amber-400">{studentCerts.length}</div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Average Progress</span>
            <div className="text-2xl font-extrabold text-emerald-400">{overallAvgProgress}%</div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Unread Alert</span>
            <div className="text-2xl font-extrabold text-indigo-400">
              {notifications.filter((n) => !n.read).length}
            </div>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex border-b border-slate-800 gap-2 overflow-x-auto pb-1">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'courses', label: 'My Courses', icon: BookOpen },
            { id: 'certificates', label: 'Certificates', icon: Award },
            { id: 'profile', label: 'Profile Details', icon: User },
            { id: 'notifications', label: 'Notifications', icon: Bell },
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

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* My Active Courses Preview */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center justify-between">
                <span>Active Course Enrolments</span>
                <span className="text-xs text-indigo-400 font-semibold">{studentEnrollments.length} Active</span>
              </h3>

              <div className="space-y-4">
                {studentEnrollments.map((enr) => (
                  <div
                    key={enr.enrollmentId}
                    className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 hover:border-slate-700 transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-mono text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded">
                          ID: {enr.enrollmentId}
                        </span>
                        <h4 className="font-extrabold text-white text-base mt-1">{enr.courseName}</h4>
                      </div>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full w-fit">
                        {enr.paymentStatus} (₹{enr.amount})
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-400">
                          {enr.completedLessons} of {enr.totalLessons} Lessons Completed
                        </span>
                        <span className="text-indigo-300">{enr.progressPercentage}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500 rounded-full"
                          style={{ width: `${enr.progressPercentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[11px] text-slate-400">Enrolled: {enr.enrollmentDate}</span>
                      <Link
                        href={`/learn/${enr.courseId}`}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-indigo-600/30"
                      >
                        Continue Learning LMS <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Classes & Schedule Timeline */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-400" /> Upcoming Classes Schedule
              </h3>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                {[
                  {
                    title: 'Python OOP Bank Systems Workshop',
                    course: 'Python Programming',
                    time: 'Tomorrow, 5:00 PM IST',
                    instructor: 'Dr. John Smith',
                  },
                  {
                    title: 'Next.js 16 Server Components Deep Dive',
                    course: 'Full Stack Web Dev',
                    time: 'Friday, 6:30 PM IST',
                    instructor: 'Sarah Jenkins',
                  },
                  {
                    title: 'AWS VPC Architecture Live Q&A',
                    course: 'AWS Cloud Architect',
                    time: 'Saturday, 11:00 AM IST',
                    instructor: 'Prof. Rajesh Sharma',
                  },
                ].map((cls, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1 hover:border-slate-700 transition-all"
                  >
                    <div className="text-xs font-bold text-white">{cls.title}</div>
                    <div className="text-[11px] text-indigo-400 font-semibold">{cls.course}</div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3 text-slate-500" /> {cls.time} • {cls.instructor}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* My Courses Tab */}
        {activeTab === 'courses' && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">All Enrolled Courses</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {studentEnrollments.map((enr) => (
                <div key={enr.enrollmentId} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded">
                        Enrollment #{enr.enrollmentId}
                      </span>
                      <h4 className="font-bold text-white text-base mt-1">{enr.courseName}</h4>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                      {enr.paymentStatus}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-400 font-semibold">
                      <span>Progress</span>
                      <span>{enr.progressPercentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${enr.progressPercentage}%` }} />
                    </div>
                  </div>

                  {enr.quizScores.length > 0 && (
                    <div className="p-3 bg-slate-950 rounded-xl text-xs space-y-1 border border-slate-800">
                      <div className="font-semibold text-slate-300">Quiz Scores:</div>
                      {enr.quizScores.map((q) => (
                        <div key={q.quizId} className="flex justify-between text-slate-400 text-[11px]">
                          <span>{q.title}</span>
                          <span className="font-bold text-indigo-400">{q.score} / {q.maxScore}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <Link
                    href={`/learn/${enr.courseId}`}
                    className="block w-full py-2.5 text-center rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors"
                  >
                    Open LMS Workspace
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificates Tab */}
        {activeTab === 'certificates' && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">Earned Certificates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {studentCerts.map((cert) => (
                <div
                  key={cert.certificateId}
                  className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 hover:border-amber-500/50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">{cert.courseName}</h4>
                      <span className="text-xs text-slate-400 font-mono">No: {cert.certificateNumber}</span>
                    </div>
                  </div>

                  <div className="text-xs text-slate-400 space-y-1">
                    <div>Issued Date: <strong className="text-slate-200">{cert.issueDate}</strong></div>
                    <div>Instructor: <strong className="text-slate-200">{cert.instructorName}</strong></div>
                  </div>

                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 transition-colors shadow-lg shadow-amber-500/20"
                  >
                    <ExternalLink className="w-4 h-4" /> View & Print Certificate PDF
                  </button>
                </div>
              ))}

              {studentCerts.length === 0 && (
                <div className="col-span-2 text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800">
                  <Award className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <h4 className="font-bold text-white">No certificates unlocked yet</h4>
                  <p className="text-xs text-slate-400 mt-1">Complete 100% of your course lessons to receive your certificate.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Profile Details Tab (Matching Module 2 & 4 specifications) */}
        {activeTab === 'profile' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-2xl space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-400" /> Student Profile Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-500 block">Full Name</span>
                <span className="font-bold text-white text-sm">{currentStudent?.name || 'Vignesh Kumar'}</span>
              </div>
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-500 block">Student ID</span>
                <span className="font-mono font-bold text-indigo-400 text-sm">{currentStudent?.studentId || 'STU-2026-1001'}</span>
              </div>
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-500 block">Email Address</span>
                <span className="font-semibold text-slate-200">{currentStudent?.email || 'vignesh@example.com'}</span>
              </div>
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-500 block">Phone Number</span>
                <span className="font-semibold text-slate-200">{currentStudent?.phone || '+91 98765 43210'}</span>
              </div>
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-500 block">Date of Birth</span>
                <span className="font-semibold text-slate-200">{currentStudent?.dob || '1998-04-14'}</span>
              </div>
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-500 block">Gender</span>
                <span className="font-semibold text-slate-200">{currentStudent?.gender || 'Male'}</span>
              </div>
              <div className="sm:col-span-2 p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-500 block">Address</span>
                <span className="font-semibold text-slate-200">{currentStudent?.address || '12-A, Cyber Hills, Tech City, Hyderabad, TG'}</span>
              </div>
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="space-y-4 max-w-3xl">
            <h3 className="text-xl font-bold text-white">System Notifications</h3>
            <div className="space-y-3">
              {notifications.map((n) => (
                <div key={n.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                  <div className="flex justify-between items-center text-xs font-bold text-white">
                    <span>{n.title}</span>
                    <span className="text-[10px] text-slate-500">{n.date}</span>
                  </div>
                  <p className="text-xs text-slate-400">{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
