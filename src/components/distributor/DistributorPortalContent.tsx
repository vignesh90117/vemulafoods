'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle2, Building, ShieldAlert, Award, Globe } from 'lucide-react';
import Toast from '@/components/ui/Toast';

const distributorSchema = z.object({
  name: z.string().min(2, 'Contact name is required'),
  companyName: z.string().min(2, 'Company/Distributor firm is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone must be at least 10 digits').max(15, 'Phone is too long'),
  state: z.string().min(1, 'Please select a state'),
  city: z.string().min(1, 'Please specify target city'),
  investmentRange: z.string().min(1, 'Please select investment range'),
  experience: z.string().min(1, 'Please select FMCG experience'),
  message: z.string().min(10, 'Please describe your warehouse capacity and distribution footprint (min 10 chars)'),
});

type DistributorFormData = z.infer<typeof distributorSchema>;

export const DistributorPortalContent: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DistributorFormData>({
    resolver: zodResolver(distributorSchema),
  });

  const onSubmit = async (data: DistributorFormData) => {
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch('/api/distributors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        setSuccess(true);
        setToastMsg('Distributor application logged successfully!');
        setToastType('success');
        reset();
      } else {
        setToastMsg(result.error || 'Failed to submit application.');
        setToastType('error');
      }
    } catch (error) {
      setToastMsg('Network connection error. Try again.');
      setToastType('error');
    } finally {
      setLoading(false);
    }
  };

  const requirements = [
    { title: 'Warehouse Space', desc: 'Minimum 800 - 1500 sq. ft. of clean, dry, rodent-free storage capacity with easy truck loading docks.', icon: <Building className="h-5 w-5 text-emerald-800" /> },
    { title: 'Investment Capital', desc: 'Willingness to invest ₹5 Lakhs - ₹15 Lakhs in rolling stock, logistics, and deposits based on area sizing.', icon: <Award className="h-5 w-5 text-emerald-800" /> },
    { title: 'Logistics Network', desc: 'Dedicated delivery auto/truck and sales staff to cover local kirana shops, supermarkets, and hotels.', icon: <Globe className="h-5 w-5 text-emerald-800" /> }
  ];

  const statesList = [
    'Andhra Pradesh', 'Telangana', 'Karnataka', 'Tamil Nadu', 'Maharashtra',
    'Delhi', 'Uttar Pradesh', 'Madhya Pradesh', 'Gujarat', 'Other'
  ];

  const investmentRanges = [
    '₹3 Lakhs - ₹5 Lakhs',
    '₹5 Lakhs - ₹10 Lakhs',
    '₹10 Lakhs - ₹15 Lakhs',
    '₹15 Lakhs +'
  ];

  const experienceRanges = [
    'No FMCG experience',
    '1 - 3 years',
    '3 - 5 years',
    '5+ years'
  ];

  return (
    <div className="space-y-20">
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      {/* Grid requirements */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {requirements.map((r, i) => (
          <div key={i} className="bg-gray-50/50 border border-gray-100 rounded-3xl p-8 space-y-4 hover:-translate-y-1 transition-all duration-300">
            <div className="h-12 w-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
              {r.icon}
            </div>
            <h3 className="font-serif text-lg font-bold text-gray-900">{r.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">{r.desc}</p>
          </div>
        ))}
      </section>

      {/* Process & Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Onboarding Highlights */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest block">
              Distributor Model
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
              Exclusive Territory Rights
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">
              Vemula Foods operates on an exclusive area distributorship model. We grant sole distribution rights for specific pin-codes or districts to ensure stable margins and healthy market control without internal bidding.
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200/40 p-6 rounded-3xl space-y-4">
            <h4 className="font-serif text-sm font-bold text-emerald-950 flex items-center space-x-1.5">
              <ShieldAlert className="h-4.5 w-4.5 text-amber-600" />
              <span>Partner Privileges</span>
            </h4>
            <ul className="space-y-2 text-xs text-emerald-900 font-medium">
              <li>• Sole territory rights with direct stock shipments</li>
              <li>• Centralized marketing support &amp; leads routing</li>
              <li>• Premium packaging design that stands out</li>
              <li>• Consistent batch quality backed by lab trace reports</li>
            </ul>
          </div>
        </div>

        {/* Distributor Registration Form */}
        <div className="lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-8 shadow-xs premium-shadow">
          <div className="mb-6">
            <h3 className="font-serif text-xl font-bold text-gray-900">Distributor Registration</h3>
            <p className="text-[11px] text-gray-400 mt-1 font-semibold">
              Fill in your commercial parameters. Our business development team will review it.
            </p>
          </div>

          {success ? (
            <div className="text-center py-10 bg-emerald-50/50 border border-emerald-100 rounded-2xl space-y-3">
              <CheckCircle2 className="h-12 w-12 text-emerald-700 mx-auto" />
              <h4 className="font-serif text-lg font-bold text-gray-900">Registration Received!</h4>
              <p className="text-xs text-gray-500 max-w-sm mx-auto font-medium">
                Thank you for applying. A summary of onboarding guidelines has been dispatched to your email. Our regional sales executive will call you within 48 hours.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="px-5 py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 cursor-pointer focus:outline-none"
              >
                Apply Another Region
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Contact Person Name</label>
                  <input
                    type="text"
                    {...register('name')}
                    placeholder="e.g. Srinivas Reddy"
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                  />
                  {errors.name && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.name.message}</span>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Distributor Firm Name</label>
                  <input
                    type="text"
                    {...register('companyName')}
                    placeholder="e.g. Reddy Logistics &amp; Distribution"
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                  />
                  {errors.companyName && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.companyName.message}</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Email Address</label>
                  <input
                    type="email"
                    {...register('email')}
                    placeholder="e.g. srinivas@reddycorp.com"
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                  />
                  {errors.email && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.email.message}</span>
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
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Target State</label>
                  <select
                    {...register('state')}
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors cursor-pointer"
                  >
                    <option value="">-- Choose State --</option>
                    {statesList.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.state && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.state.message}</span>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Target City / Region</label>
                  <input
                    type="text"
                    {...register('city')}
                    placeholder="e.g. Nellore"
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                  />
                  {errors.city && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.city.message}</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Warehouse Investment Range</label>
                  <select
                    {...register('investmentRange')}
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors cursor-pointer"
                  >
                    <option value="">-- Select Investment --</option>
                    {investmentRanges.map(i => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                  {errors.investmentRange && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.investmentRange.message}</span>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Distribution Experience</label>
                  <select
                    {...register('experience')}
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors cursor-pointer"
                  >
                    <option value="">-- Select Experience --</option>
                    {experienceRanges.map(exp => (
                      <option key={exp} value={exp}>{exp}</option>
                    ))}
                  </select>
                  {errors.experience && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.experience.message}</span>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Logistics &amp; Storage Details</label>
                <textarea
                  rows={4}
                  {...register('message')}
                  placeholder="Specify warehouse sizes (sq. ft.), transport vehicles owned, and names of other brands you currently distribute."
                  className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors resize-none"
                />
                {errors.message && (
                  <span className="text-[10px] text-red-500 font-semibold">{errors.message.message}</span>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer focus:outline-none"
              >
                <Send className="h-4 w-4" />
                <span>{loading ? 'Submitting Registry...' : 'Submit Distributor Registration'}</span>
              </button>
            </form>
          )}
        </div>

      </section>
    </div>
  );
};
export default DistributorPortalContent;
