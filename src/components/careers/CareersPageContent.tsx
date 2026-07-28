'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Briefcase, GraduationCap, Send, CheckCircle2, ChevronRight } from 'lucide-react';
import Toast from '@/components/ui/Toast';

interface CareerOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  requirements: string; // Semicolon-separated string
}

interface CareersPageContentProps {
  openings: CareerOpening[];
}

const applicationSchema = z.object({
  openingId: z.string().min(1, 'Please select a job profile'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone must be at least 10 digits'),
  resumeUrl: z.string().min(1, 'Resume path or link is required'),
  coverLetter: z.string().optional(),
});

type ApplicationFormData = z.infer<typeof applicationSchema>;

export const CareersPageContent: React.FC<CareersPageContentProps> = ({ openings }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string>('');
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
  });

  const onSubmit = async (data: ApplicationFormData) => {
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        setSuccess(true);
        setToastMsg('Application submitted successfully!');
        setToastType('success');
        reset();
        setSelectedJobId('');
      } else {
        setToastMsg(result.error || 'Failed to submit application.');
        setToastType('error');
      }
    } catch (error) {
      setToastMsg('Connection error. Try again.');
      setToastType('error');
    } finally {
      setLoading(false);
    }
  };

  const handleApplyClick = (jobId: string) => {
    setSelectedJobId(jobId);
    setValue('openingId', jobId);
    // Smooth scroll to application form
    const formElement = document.getElementById('application-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const benefits = [
    { title: 'Comprehensive Health Cover', desc: 'Full medical cover for employees and immediate family dependents.' },
    { title: 'Free Plant Lunches', desc: 'Hot, nutritious organic food served daily at our corporate processing facilities.' },
    { title: 'Fair-Trade Bonus Pool', desc: 'Annual sales bonuses linked to successful farmer crop volume achievements.' }
  ];

  return (
    <div className="space-y-20">
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      {/* Benefits Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {benefits.map((b, i) => (
          <div key={i} className="bg-gray-50/50 border border-gray-100 rounded-3xl p-8 space-y-3">
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/50 inline-block">
              Perk 0{i + 1}
            </span>
            <h3 className="font-serif text-lg font-bold text-gray-900">{b.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">{b.desc}</p>
          </div>
        ))}
      </section>

      {/* Two Column Grid: Openings List vs Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Jobs list */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-4">
            <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest block">
              Join the Team
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
              Active Job Profiles
            </h2>
            <p className="text-xs text-gray-500 font-medium">
              Join a team dedicated to agricultural purity and retail expansion. Click apply to trigger the resume form.
            </p>
          </div>

          {openings.length > 0 ? (
            <div className="space-y-4">
              {openings.map(job => (
                <div
                  key={job.id}
                  className="bg-white border border-gray-100 rounded-3xl p-6 hover:shadow-xl hover:shadow-black/2 hover:border-emerald-700/5 transition-all duration-300 space-y-4 premium-shadow"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-amber-600 uppercase tracking-widest block">
                        {job.department}
                      </span>
                      <h3 className="font-serif text-base font-bold text-gray-900">{job.title}</h3>
                    </div>
                    <span className="text-[9px] font-extrabold uppercase text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-700/10">
                      {job.type}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    <span className="flex items-center space-x-1">
                      <MapPin className="h-3.5 w-3.5 text-gray-300" />
                      <span>{job.location}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <GraduationCap className="h-3.5 w-3.5 text-gray-300" />
                      <span>{job.experience}</span>
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    {job.description}
                  </p>

                  <div className="space-y-2 border-t border-gray-50/50 pt-4">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Requirements:</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-gray-600 font-medium">
                      {job.requirements.split(';').map((req, i) => (
                        <li key={i} className="flex items-start space-x-1">
                          <span className="text-emerald-700 font-bold">•</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleApplyClick(job.id)}
                    className="w-full mt-2 py-2.5 rounded-xl border border-gray-200 text-emerald-800 hover:bg-emerald-50 hover:border-emerald-700/20 text-xs font-bold transition-all flex items-center justify-center space-x-1 cursor-pointer focus:outline-none"
                  >
                    <span>Apply to this Profile</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center bg-gray-50 border border-dashed border-gray-100 rounded-3xl">
              <Briefcase className="h-10 w-10 text-gray-300 mx-auto mb-2" />
              <p className="text-xs text-gray-500 font-medium">
                No active openings listed. Send speculative resumes to hr@vemulafoods.com
              </p>
            </div>
          )}
        </div>

        {/* Application Form */}
        <div
          id="application-form-section"
          className="lg:col-span-6 bg-white border border-gray-100 rounded-3xl p-8 shadow-xs premium-shadow scroll-mt-28"
        >
          <div className="mb-6">
            <h3 className="font-serif text-xl font-bold text-gray-900">Career Application</h3>
            <p className="text-[11px] text-gray-400 mt-1 font-semibold">
              Fill in your parameters and provide a resume URL or link (Google Drive/Dropbox) below.
            </p>
          </div>

          {success ? (
            <div className="text-center py-10 bg-emerald-50/50 border border-emerald-100 rounded-2xl space-y-3">
              <CheckCircle2 className="h-12 w-12 text-emerald-700 mx-auto" />
              <h4 className="font-serif text-lg font-bold text-gray-900">Application Lodged!</h4>
              <p className="text-xs text-gray-500 max-w-xs mx-auto font-medium">
                Thank you for applying. We have registered your application. Our recruitment staff will email you for further scheduling if shortlisted.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="px-5 py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 cursor-pointer focus:outline-none"
              >
                Apply for Another Job
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Select Job Profile</label>
                <select
                  {...register('openingId')}
                  value={selectedJobId}
                  onChange={e => setSelectedJobId(e.target.value)}
                  className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors cursor-pointer"
                >
                  <option value="">-- Choose opening --</option>
                  {openings.map(job => (
                    <option key={job.id} value={job.id}>
                      {job.title} ({job.department})
                    </option>
                  ))}
                  <option value="general-speculative">Speculative General Application</option>
                </select>
                {errors.openingId && (
                  <span className="text-[10px] text-red-500 font-semibold">{errors.openingId.message}</span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Full Name</label>
                  <input
                    type="text"
                    {...register('name')}
                    placeholder="e.g. Ramesh Gowda"
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                  />
                  {errors.name && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.name.message}</span>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    {...register('phone')}
                    placeholder="e.g. 9876543210"
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                  />
                  {errors.phone && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.phone.message}</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-bold text-gray-700">Email Address</label>
                  <input
                    type="email"
                    {...register('email')}
                    placeholder="e.g. ramesh@email.com"
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                  />
                  {errors.email && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.email.message}</span>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Resume Link / URL</label>
                <input
                  type="text"
                  {...register('resumeUrl')}
                  placeholder="e.g. https://drive.google.com/.../my-cv.pdf"
                  className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                />
                {errors.resumeUrl && (
                  <span className="text-[10px] text-red-500 font-semibold">{errors.resumeUrl.message}</span>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Cover Letter (Optional)</label>
                <textarea
                  rows={4}
                  {...register('coverLetter')}
                  placeholder="Tell us why you want to join Vemula Foods..."
                  className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer focus:outline-none"
              >
                <Send className="h-4 w-4" />
                <span>{loading ? 'Submitting CV...' : 'Submit CV Application'}</span>
              </button>
            </form>
          )}
        </div>

      </section>
    </div>
  );
};
export default CareersPageContent;
