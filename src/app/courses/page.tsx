'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useCourseContext } from '@/context/CourseContext';
import CourseCard from '@/components/courses/CourseCard';
import EnrollmentModal from '@/components/enrollment/EnrollmentModal';
import { Course } from '@/data/mockData';
import { Search, Filter, BookOpen, SlidersHorizontal, RotateCcw } from 'lucide-react';

function CourseCatalogContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'All';

  const { courses } = useCourseContext();

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [maxFee, setMaxFee] = useState<number>(7000);
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'fee-low' | 'fee-high'>('popular');

  const [selectedEnrollCourse, setSelectedEnrollCourse] = useState<Course | null>(null);

  const categories = ['All', 'Programming', 'Web Development', 'Cloud & Security', 'Data Science', 'Design'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = useMemo(() => {
    return courses
      .filter((c) => {
        const matchesSearch =
          c.courseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.instructorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.courseId.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
        const matchesLvl = selectedLevel === 'All' || c.level === selectedLevel;
        const matchesLang = selectedLanguage === 'All' || c.language === selectedLanguage;
        const matchesFee = c.fee <= maxFee;

        return matchesSearch && matchesCat && matchesLvl && matchesLang && matchesFee;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'fee-low') return a.fee - b.fee;
        if (sortBy === 'fee-high') return b.fee - a.fee;
        return b.reviewsCount - a.reviewsCount;
      });
  }, [courses, searchQuery, selectedCategory, selectedLevel, selectedLanguage, maxFee, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedLevel('All');
    setSelectedLanguage('All');
    setMaxFee(7000);
    setSortBy('popular');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <EnrollmentModal
        course={selectedEnrollCourse}
        isOpen={!!selectedEnrollCourse}
        onClose={() => setSelectedEnrollCourse(null)}
      />

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-indigo-400">
            <BookOpen className="w-4 h-4" /> Academic Course Catalog
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Explore All Courses</h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Browse through our accredited tech courses. Filter by domain, skill level, maximum fee, or instructor.
          </p>
        </div>

        {/* Filter Bar & Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Filters Sidebar */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6 sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 font-bold text-white text-base">
                <SlidersHorizontal className="w-4 h-4 text-indigo-400" /> Filter Courses
              </div>
              <button
                onClick={resetFilters}
                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Search Input */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">Search Course</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Course name, ID, instructor..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-800 text-xs text-slate-100 placeholder-slate-500 pl-9 pr-3 py-2 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-slate-800 text-xs text-slate-100 px-3 py-2 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Level */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">Difficulty Level</label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full bg-slate-800 text-xs text-slate-100 px-3 py-2 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
              >
                {levels.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>

            {/* Fee Range Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-300">
                <span>Max Fee</span>
                <span className="text-emerald-400 font-bold">₹{maxFee.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={2000}
                max={7000}
                step={500}
                value={maxFee}
                onChange={(e) => setMaxFee(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            {/* Sort By */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">Sort Results</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-slate-800 text-xs text-slate-100 px-3 py-2 rounded-xl border border-slate-700 focus:ring-2 focus:ring-indigo-500"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="fee-low">Fee: Low to High</option>
                <option value="fee-high">Fee: High to Low</option>
              </select>
            </div>
          </div>

          {/* Courses Main Grid */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Showing {filteredCourses.length} courses</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.courseId}
                  course={course}
                  onEnroll={(c) => setSelectedEnrollCourse(c)}
                />
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800">
                <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white">No courses match your filter criteria</h3>
                <p className="text-xs text-slate-400 mt-1">Try resetting the fee slider or clearing filters.</p>
                <button
                  onClick={resetFilters}
                  className="mt-4 px-4 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CourseCatalogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-8">
        <div className="text-center space-y-2">
          <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-400 font-semibold">Loading Course Catalog...</p>
        </div>
      </div>
    }>
      <CourseCatalogContent />
    </Suspense>
  );
}
