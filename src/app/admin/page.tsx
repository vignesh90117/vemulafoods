'use client';

import React, { useState } from 'react';
import { useCourseContext } from '@/context/CourseContext';
import { Course, Instructor } from '@/data/mockData';
import {
  ShieldCheck,
  Plus,
  Trash2,
  Edit,
  DollarSign,
  TrendingUp,
  Users,
  BookOpen,
  Award,
  Bell,
  Download,
  CheckCircle2,
  XCircle,
  FileSpreadsheet,
  Send,
} from 'lucide-react';

export default function AdminPanelPage() {
  const {
    courses,
    students,
    enrollments,
    payments,
    instructors,
    certificates,
    addCourse,
    deleteCourse,
    addInstructor,
    approveEnrollment,
    sendSystemNotification,
  } = useCourseContext();

  const [activeTab, setActiveTab] = useState<'analytics' | 'courses' | 'instructors' | 'students' | 'enrollments' | 'payments' | 'notifications'>('analytics');

  // Add Course Modal form
  const [showAddCourseModal, setShowAddCourseModal] = useState(false);
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseDesc, setNewCourseDesc] = useState('');
  const [newCourseCat, setNewCourseCat] = useState('Programming');
  const [newCourseInst, setNewCourseInst] = useState(instructors[0]?.name || 'Dr. John Smith');
  const [newCourseFee, setNewCourseFee] = useState(3999);
  const [newCourseSeats, setNewCourseSeats] = useState(40);
  const [newCourseDuration, setNewCourseDuration] = useState('8 Weeks');
  const [newCourseLevel, setNewCourseLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');

  // Add Instructor Modal form
  const [showAddInstModal, setShowAddInstModal] = useState(false);
  const [instName, setInstName] = useState('');
  const [instEmail, setInstEmail] = useState('');
  const [instSpec, setInstSpec] = useState('');

  // Send Notification state
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMsg, setNotifMsg] = useState('');
  const [notifSuccess, setNotifSuccess] = useState(false);

  // Financial Metrics
  const totalStudentsCount = students.length;
  const totalCoursesCount = courses.length;
  const totalEnrollmentsCount = enrollments.length;
  const totalRevenue = payments.reduce((acc, curr) => acc + curr.amount, 0);

  // Find most popular course
  const courseCounts: Record<string, number> = {};
  enrollments.forEach((e) => {
    courseCounts[e.courseName] = (courseCounts[e.courseName] || 0) + 1;
  });
  let mostPopularCourse = 'Python Programming Masterclass';
  let maxEnrCount = 0;
  Object.entries(courseCounts).forEach(([name, count]) => {
    if (count > maxEnrCount) {
      maxEnrCount = count;
      mostPopularCourse = name;
    }
  });

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseName) return;
    addCourse({
      courseName: newCourseName,
      description: newCourseDesc,
      category: newCourseCat,
      instructorId: 'INS-101',
      instructorName: newCourseInst,
      duration: newCourseDuration,
      level: newCourseLevel,
      language: 'English',
      fee: newCourseFee,
      startDate: '2026-08-15',
      endDate: '2026-10-15',
      availableSeats: newCourseSeats,
      totalSeats: newCourseSeats,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
      syllabi: [{ id: 'L1', title: '1. Introduction Module', duration: '45 mins' }],
    });
    setShowAddCourseModal(false);
    setNewCourseName('');
  };

  const handleCreateInstructor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!instName || !instEmail) return;
    addInstructor({
      name: instName,
      email: instEmail,
      specialization: instSpec,
      bio: 'Senior Academic Lecturer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
      assignedCourseIds: [],
    });
    setShowAddInstModal(false);
    setInstName('');
    setInstEmail('');
  };

  const handleSendNotif = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle || !notifMsg) return;
    sendSystemNotification(notifTitle, notifMsg, 'info');
    setNotifSuccess(true);
    setNotifTitle('');
    setNotifMsg('');
    setTimeout(() => setNotifSuccess(false), 3000);
  };

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['PaymentID,Student,Course,Amount,Method,Date,Status']
        .concat(
          payments.map(
            (p) => `${p.paymentId},"${p.studentName}","${p.courseName}",${p.amount},${p.paymentMethod},${p.paymentDate},${p.status}`
          )
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `vemula_foods_sales_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Admin Header */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-semibold border border-purple-500/20">
              <ShieldCheck className="w-4 h-4" /> System Administrator Panel
            </div>
            <h1 className="text-3xl font-extrabold text-white">Platform Control & Analytics</h1>
            <p className="text-xs text-slate-400">
              Manage courses, instructors, student enrollments, payment ledgers, and export revenue reports.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddCourseModal(true)}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all"
            >
              <Plus className="w-4 h-4" /> Add New Course
            </button>
            <button
              onClick={handleExportCSV}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all"
            >
              <FileSpreadsheet className="w-4 h-4" /> Export CSV Report
            </button>
          </div>
        </div>

        {/* Financial Metrics Cards (Matching Module 14 Reports) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Students</span>
            <div className="text-2xl font-extrabold text-white">{totalStudentsCount}</div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Courses</span>
            <div className="text-2xl font-extrabold text-indigo-400">{totalCoursesCount}</div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Enrollments</span>
            <div className="text-2xl font-extrabold text-emerald-400">{totalEnrollmentsCount}</div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Monthly Revenue</span>
            <div className="text-2xl font-extrabold text-amber-400">₹{totalRevenue.toLocaleString()}</div>
          </div>
        </div>

        {/* Admin Nav Tabs */}
        <div className="flex border-b border-slate-800 gap-2 overflow-x-auto pb-1">
          {[
            { id: 'analytics', label: 'Analytics Reports', icon: TrendingUp },
            { id: 'courses', label: 'Manage Courses', icon: BookOpen },
            { id: 'instructors', label: 'Manage Instructors', icon: Users },
            { id: 'students', label: 'Manage Students', icon: Users },
            { id: 'enrollments', label: 'Approve Enrollments', icon: CheckCircle2 },
            { id: 'payments', label: 'Payment Ledger', icon: DollarSign },
            { id: 'notifications', label: 'System Notifications', icon: Bell },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 text-xs font-bold rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
                  active
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: Analytics Reports (Module 14) */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="font-bold text-white text-base">Key Performance Indicators</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Most Popular Course</span>
                  <span className="font-bold text-indigo-300">{mostPopularCourse}</span>
                </div>
                <div className="flex justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Average Completion Rate</span>
                  <span className="font-bold text-emerald-400">88.5%</span>
                </div>
                <div className="flex justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Certificates Awarded</span>
                  <span className="font-bold text-amber-400">{certificates.length}</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="font-bold text-white text-base">Instructor Performance Breakdown</h3>
              <div className="space-y-2 text-xs">
                {instructors.map((inst) => (
                  <div key={inst.instructorId} className="flex justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <div>
                      <div className="font-bold text-white">{inst.name}</div>
                      <div className="text-[10px] text-slate-500">{inst.specialization}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-indigo-300">5.0 ⭐ Rating</div>
                      <div className="text-[10px] text-emerald-400">99.4% Student Satisfaction</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Manage Courses (Add/Edit/Delete) */}
        {activeTab === 'courses' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Course Management</h3>
              <button
                onClick={() => setShowAddCourseModal(true)}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Course
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((c) => (
                <div key={c.courseId} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 relative">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded">
                      ID: {c.courseId}
                    </span>
                    <button
                      onClick={() => deleteCourse(c.courseId)}
                      className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                      title="Delete Course"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <h4 className="font-extrabold text-white text-sm">{c.courseName}</h4>
                  <div className="text-xs text-slate-400">Instructor: {c.instructorName} • ₹{c.fee}</div>
                  <div className="text-[11px] text-indigo-300">Seats: {c.availableSeats} / {c.totalSeats}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Manage Instructors */}
        {activeTab === 'instructors' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Instructor Directory</h3>
              <button
                onClick={() => setShowAddInstModal(true)}
                className="px-3.5 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Instructor
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {instructors.map((inst) => (
                <div key={inst.instructorId} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="font-bold text-white text-sm">{inst.name}</div>
                  <div className="text-xs text-indigo-400">{inst.specialization}</div>
                  <div className="text-[11px] text-slate-400">{inst.email}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Manage Students */}
        {activeTab === 'students' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Registered Students Database</h3>
            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase font-bold tracking-wider">
                  <tr>
                    <th className="py-3.5 px-5">Student ID & Name</th>
                    <th className="py-3.5 px-5">Email</th>
                    <th className="py-3.5 px-5">Phone</th>
                    <th className="py-3.5 px-5">Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {students.map((s) => (
                    <tr key={s.studentId}>
                      <td className="py-3.5 px-5 font-bold text-white">
                        {s.name} <span className="text-[10px] text-indigo-400 font-mono block">{s.studentId}</span>
                      </td>
                      <td className="py-3.5 px-5 text-slate-300">{s.email}</td>
                      <td className="py-3.5 px-5 text-slate-400">{s.phone}</td>
                      <td className="py-3.5 px-5 text-slate-400">{s.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: Approve Enrollments */}
        {activeTab === 'enrollments' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Course Enrollment Approvals</h3>
            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase font-bold tracking-wider">
                  <tr>
                    <th className="py-3.5 px-5">Enrollment ID</th>
                    <th className="py-3.5 px-5">Student</th>
                    <th className="py-3.5 px-5">Course</th>
                    <th className="py-3.5 px-5">Amount</th>
                    <th className="py-3.5 px-5">Status & Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {enrollments.map((enr) => (
                    <tr key={enr.enrollmentId}>
                      <td className="py-3.5 px-5 font-mono text-indigo-300 font-bold">{enr.enrollmentId}</td>
                      <td className="py-3.5 px-5 font-semibold text-white">{enr.studentName}</td>
                      <td className="py-3.5 px-5 text-slate-300">{enr.courseName}</td>
                      <td className="py-3.5 px-5 font-bold text-emerald-400">₹{enr.amount}</td>
                      <td className="py-3.5 px-5">
                        <button
                          onClick={() => approveEnrollment(enr.enrollmentId)}
                          className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold text-[11px]"
                        >
                          Approved ({enr.paymentStatus})
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: Payment Ledger Table */}
        {activeTab === 'payments' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Transactions Ledger</h3>
              <button
                onClick={handleExportCSV}
                className="px-3.5 py-1.5 bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Download CSV
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase font-bold tracking-wider">
                  <tr>
                    <th className="py-3.5 px-5">Payment ID & Ref</th>
                    <th className="py-3.5 px-5">Student</th>
                    <th className="py-3.5 px-5">Course</th>
                    <th className="py-3.5 px-5">Amount Paid</th>
                    <th className="py-3.5 px-5">Method</th>
                    <th className="py-3.5 px-5">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {payments.map((p) => (
                    <tr key={p.paymentId}>
                      <td className="py-3.5 px-5">
                        <div className="font-mono font-bold text-indigo-400">{p.paymentId}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{p.transactionRef}</div>
                      </td>
                      <td className="py-3.5 px-5 font-semibold text-white">{p.studentName}</td>
                      <td className="py-3.5 px-5 text-slate-300">{p.courseName}</td>
                      <td className="py-3.5 px-5 font-bold text-emerald-400">₹{p.amount.toLocaleString()}</td>
                      <td className="py-3.5 px-5 text-slate-300">{p.paymentMethod}</td>
                      <td className="py-3.5 px-5 text-slate-400">{p.paymentDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 7: System Notifications Sender */}
        {activeTab === 'notifications' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-xl space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-indigo-400" /> Broadcast System Notification
            </h3>

            {notifSuccess && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Notification broadcasted to all students!
              </div>
            )}

            <form onSubmit={handleSendNotif} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Notification Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 🚀 New Advanced AI Course Launched!"
                  value={notifTitle}
                  onChange={(e) => setNotifTitle(e.target.value)}
                  className="w-full bg-slate-800 text-xs text-slate-100 placeholder-slate-500 px-4 py-2.5 rounded-xl border border-slate-700 focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Notification Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Enter detailed broadcast message..."
                  value={notifMsg}
                  onChange={(e) => setNotifMsg(e.target.value)}
                  className="w-full bg-slate-800 text-xs text-slate-100 placeholder-slate-500 px-4 py-2.5 rounded-xl border border-slate-700 focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Broadcast Notification
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Add Course Modal */}
      {showAddCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-lg space-y-4">
            <h3 className="text-lg font-bold text-white">Add New Course to Catalog</h3>
            <form onSubmit={handleCreateCourse} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Course Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cybersecurity & Ethical Hacking"
                  value={newCourseName}
                  onChange={(e) => setNewCourseName(e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 px-3 py-2 rounded-xl border border-slate-700"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Detailed course description..."
                  value={newCourseDesc}
                  onChange={(e) => setNewCourseDesc(e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 px-3 py-2 rounded-xl border border-slate-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Fee (₹)</label>
                  <input
                    type="number"
                    value={newCourseFee}
                    onChange={(e) => setNewCourseFee(Number(e.target.value))}
                    className="w-full bg-slate-800 text-slate-100 px-3 py-2 rounded-xl border border-slate-700"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Total Seats</label>
                  <input
                    type="number"
                    value={newCourseSeats}
                    onChange={(e) => setNewCourseSeats(Number(e.target.value))}
                    className="w-full bg-slate-800 text-slate-100 px-3 py-2 rounded-xl border border-slate-700"
                  />
                </div>
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddCourseModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-xl"
                >
                  Create Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Instructor Modal */}
      {showAddInstModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-md space-y-4">
            <h3 className="text-lg font-bold text-white">Add New Instructor</h3>
            <form onSubmit={handleCreateInstructor} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Instructor Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Ramesh Gupta"
                  value={instName}
                  onChange={(e) => setInstName(e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 px-3 py-2 rounded-xl border border-slate-700"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="manager@vemulafoods.com"
                  value={instEmail}
                  onChange={(e) => setInstEmail(e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 px-3 py-2 rounded-xl border border-slate-700"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Specialization</label>
                <input
                  type="text"
                  placeholder="Artificial Intelligence & ML"
                  value={instSpec}
                  onChange={(e) => setInstSpec(e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 px-3 py-2 rounded-xl border border-slate-700"
                />
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddInstModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white font-bold rounded-xl"
                >
                  Add Instructor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
