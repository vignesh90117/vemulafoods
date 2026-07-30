'use client';

import React from 'react';
import Link from 'next/link';
import { Course } from '@/data/mockData';
import { Star, Clock, User, Award, Users, ArrowRight, Sparkles, BookOpen } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onEnroll?: (course: Course) => void;
}

export default function CourseCard({ course, onEnroll }: CourseCardProps) {
  const levelBadgeColor =
    course.level === 'Beginner'
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
      : course.level === 'Intermediate'
      ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30'
      : 'bg-purple-500/10 text-purple-400 border-purple-500/30';

  const seatsPercentage = Math.round((course.availableSeats / course.totalSeats) * 100);

  return (
    <div className="group glass-card border border-slate-800/80 hover:border-indigo-500/70 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-indigo-500/15 relative">
      <div>
        {/* Course Thumbnail Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
          <img
            src={course.image}
            alt={course.courseName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

          {/* Floating Course ID & Level Badge */}
          <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-xl bg-slate-950/90 backdrop-blur-md text-[11px] font-mono font-extrabold text-indigo-300 border border-slate-700/80 shadow-md">
              {course.courseId}
            </span>
            <span className={`px-2.5 py-1 rounded-xl text-[10px] font-extrabold border ${levelBadgeColor}`}>
              {course.level}
            </span>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-3.5 right-3.5 bg-slate-950/90 backdrop-blur-md px-2.5 py-1 rounded-xl text-amber-400 text-xs font-bold flex items-center gap-1 border border-slate-800 shadow-md">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>{course.rating}</span>
            <span className="text-[10px] text-slate-400">({course.reviewsCount})</span>
          </div>

          {/* Category Chip */}
          <div className="absolute bottom-3 left-3.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-300 bg-indigo-500/20 backdrop-blur-md px-2.5 py-1 rounded-lg border border-indigo-500/30">
              {course.category}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-3">
          <Link href={`/courses/${course.courseId}`}>
            <h3 className="font-extrabold text-lg text-white hover:text-indigo-300 transition-colors line-clamp-2 leading-snug">
              {course.courseName}
            </h3>
          </Link>

          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {course.description}
          </p>

          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="truncate font-medium text-slate-300">{course.instructorName}</span>
            </div>
            <div className="flex items-center gap-1.5 justify-end">
              <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="font-medium text-slate-300">{course.duration}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer & CTA */}
      <div className="p-6 pt-0 space-y-4">
        {/* Seats Progress Bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-semibold text-slate-400">
            <span>Available Seats</span>
            <span className="text-indigo-300 font-bold">{course.availableSeats} left of {course.totalSeats}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full"
              style={{ width: `${seatsPercentage}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">Course Fee</span>
            <span className="text-xl font-extrabold text-emerald-400">
              ₹{course.fee.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/courses/${course.courseId}`}
              className="py-2.5 px-3.5 rounded-xl border border-slate-700/80 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 text-xs font-bold transition-all"
            >
              Details
            </Link>
            <button
              onClick={() => onEnroll && onEnroll(course)}
              className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-xs font-extrabold shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 transition-all group-hover:scale-105"
            >
              Enroll <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
