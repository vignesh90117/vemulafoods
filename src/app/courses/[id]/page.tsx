'use client';

import React, { useState, use } from 'react';
import { notFound } from 'next/navigation';
import { useCourseContext } from '@/context/CourseContext';
import EnrollmentModal from '@/components/enrollment/EnrollmentModal';
import {
  Star,
  Clock,
  User,
  Calendar,
  Globe,
  Award,
  Users,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  PlayCircle,
  FileText,
} from 'lucide-react';

interface CourseDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { id } = use(params);
  const { courses } = useCourseContext();

  const course = courses.find((c) => c.courseId.toLowerCase() === id.toLowerCase());
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold">Course Not Found</h2>
          <p className="text-slate-400 text-sm">Course ID #{id} does not exist in the system catalog.</p>
        </div>
      </div>
    );
  }

  const levelColor =
    course.level === 'Beginner'
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
      : course.level === 'Intermediate'
      ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30'
      : 'bg-purple-500/10 text-purple-400 border-purple-500/30';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <EnrollmentModal
        course={course}
        isOpen={isEnrollOpen}
        onClose={() => setIsEnrollOpen(false)}
      />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Header Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 font-mono font-bold text-xs border border-indigo-500/30">
                Course ID: {course.courseId}
              </span>
              <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${levelColor}`}>
                {course.level} Level
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold">
                {course.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              {course.courseName}
            </h1>

            <p className="text-base text-slate-300 leading-relaxed">{course.description}</p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400 pt-2 border-t border-slate-800">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{course.rating}</span>
                <span className="text-slate-400 font-normal">({course.reviewsCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-indigo-400" />
                <span>Instructor: <strong className="text-slate-200">{course.instructorName}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-slate-400" />
                <span>{course.language}</span>
              </div>
            </div>
          </div>

          {/* Pricing & CTA Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 sticky top-24">
            <div className="aspect-video rounded-2xl overflow-hidden bg-slate-800 relative">
              <img src={course.image} alt={course.courseName} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-lg">
                  <PlayCircle className="w-6 h-6" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-400 font-semibold uppercase">Total Fee</span>
                <span className="text-3xl font-extrabold text-emerald-400">
                  ₹{course.fee.toLocaleString()}
                </span>
              </div>
              <p className="text-[11px] text-emerald-400 font-medium">
                ✔ Inclusive of GST & Certificate Issue Fee
              </p>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 border-t border-slate-800 pt-4">
              <div className="flex justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> Duration
                </span>
                <span className="font-bold">{course.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> Start Date
                </span>
                <span className="font-bold">{course.startDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> End Date
                </span>
                <span className="font-bold">{course.endDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" /> Seats Remaining
                </span>
                <span className="font-bold text-indigo-400">{course.availableSeats} of {course.totalSeats}</span>
              </div>
            </div>

            <button
              onClick={() => setIsEnrollOpen(true)}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all"
            >
              Enroll Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Specifications Table (As explicitly outlined in Prompt Section 5 Example) */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400" /> Course Specifications Table
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-5">Field</th>
                  <th className="py-3 px-5">Specification Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="py-3 px-5 font-semibold text-slate-400">Course ID</td>
                  <td className="py-3 px-5 font-mono text-indigo-300 font-bold">{course.courseId}</td>
                </tr>
                <tr>
                  <td className="py-3 px-5 font-semibold text-slate-400">Course Name</td>
                  <td className="py-3 px-5 font-bold text-white">{course.courseName}</td>
                </tr>
                <tr>
                  <td className="py-3 px-5 font-semibold text-slate-400">Duration</td>
                  <td className="py-3 px-5">{course.duration}</td>
                </tr>
                <tr>
                  <td className="py-3 px-5 font-semibold text-slate-400">Instructor</td>
                  <td className="py-3 px-5 text-indigo-300">{course.instructorName}</td>
                </tr>
                <tr>
                  <td className="py-3 px-5 font-semibold text-slate-400">Course Fee</td>
                  <td className="py-3 px-5 font-bold text-emerald-400">₹{course.fee.toLocaleString()}</td>
                </tr>
                <tr>
                  <td className="py-3 px-5 font-semibold text-slate-400">Level</td>
                  <td className="py-3 px-5">{course.level}</td>
                </tr>
                <tr>
                  <td className="py-3 px-5 font-semibold text-slate-400">Available Seats</td>
                  <td className="py-3 px-5">{course.availableSeats} Seats left</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Syllabus / Curriculum Accordion */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-400" /> Syllabus & Curriculum Modules
          </h2>

          <div className="space-y-3">
            {course.syllabi.map((s, idx) => (
              <div key={s.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{s.title}</h4>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-slate-500" /> {s.duration} Video Lecture
                    </span>
                  </div>
                </div>
                <span className="text-[10px] bg-slate-800 text-slate-300 px-2.5 py-1 rounded-full font-semibold">
                  Module Ready
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
