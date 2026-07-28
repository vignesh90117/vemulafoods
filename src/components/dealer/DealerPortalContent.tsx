'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ShieldCheck, Award, TrendingUp, HelpCircle, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import Toast from '@/components/ui/Toast';
import Dealer3DCalculator from '@/components/dealer/Dealer3DCalculator';

const dealerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  companyName: z.string().min(2, 'Company/Shop name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone must be at least 10 digits').max(15, 'Phone is too long'),
  state: z.string().min(1, 'Please select a state'),
  city: z.string().min(1, 'Please specify your city'),
  message: z.string().min(10, 'Please share your shop size and requirements (min 10 chars)'),
});

type DealerFormData = z.infer<typeof dealerSchema>;

export const DealerPortalContent: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DealerFormData>({
    resolver: zodResolver(dealerSchema),
  });

  const onSubmit = async (data: DealerFormData) => {
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch('/api/dealers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      
      if (res.ok) {
        setSuccess(true);
        setToastMsg('Application submitted successfully! Check your email.');
        setToastType('success');
        reset();
      } else {
        setToastMsg(result.error || 'Failed to submit application. Try again.');
        setToastType('error');
      }
    } catch (error) {
      setToastMsg('Network connection error. Please try again.');
      setToastType('error');
    } finally {
      setLoading(false);
    }
  };

  const benefits = [
    { title: 'Healthy Profit Margins', desc: 'Enjoy highly competitive dealer margins ranging from 12% to 18% with additional volume incentives.', icon: <TrendingUp className="h-5 w-5 text-emerald-800" /> },
    { title: 'Optimum Stock Shelf Life', desc: 'Sortex cleaned and nitrogen-flushed packaging ensures a shelf life of up to 12 months with zero storage pest hazards.', icon: <ShieldCheck className="h-5 w-5 text-emerald-800" /> },
    { title: 'Point-of-Sale Collaterals', desc: 'Free POS stands, banner hangings, product catalogs, and localized store advertising campaigns.', icon: <Award className="h-5 w-5 text-emerald-800" /> }
  ];

  const steps = [
    { num: '1', title: 'Register Shop Details', desc: 'Submit the dealership inquiry form specifying your store category (supermarket, retail shop).' },
    { num: '2', title: 'GST & KYC Audit', desc: 'Our regional sales coordinator checks your business credentials and credentials verification.' },
    { num: '3', title: 'Sample Evaluation', desc: 'We deliver a complimentary product sample kit to verify optical sortex quality.' },
    { num: '4', title: 'First Order Dispatch', desc: 'Setup dealership pricing codes and dispatch stock from the closest plant warehouse.' }
  ];

  const statesList = [
    'Andhra Pradesh', 'Telangana', 'Karnataka', 'Tamil Nadu', 'Maharashtra', 
    'Delhi', 'Uttar Pradesh', 'Madhya Pradesh', 'Gujarat', 'Other'
  ];

  return (
    <div className="space-y-20">
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      {/* Dealer Value Props */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {benefits.map((b, i) => (
          <div key={i} className="bg-gray-50/50 border border-gray-100 rounded-3xl p-8 space-y-4 hover:-translate-y-1 transition-all duration-300">
            <div className="h-12 w-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
              {b.icon}
            </div>
            <h3 className="font-serif text-lg font-bold text-gray-900">{b.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">{b.desc}</p>
          </div>
        ))}
      </section>

      {/* 3D Partner ROI Calculator */}
      <section id="roi-calculator">
        <Dealer3DCalculator />
      </section>

      {/* Two Column Portal: Steps vs Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Onboarding steps list */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest block">
              Process Roadmap
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
              Four Steps to Dealer Onboarding
            </h2>
            <p className="text-xs text-gray-500 font-medium">
              We process dealer applications within 48-72 hours. Join our network of over 1,200 retail outlets.
            </p>
          </div>

          <div className="space-y-6">
            {steps.map(step => (
              <div key={step.num} className="flex items-start space-x-4">
                <span className="h-9 w-9 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center font-bold text-emerald-800 text-sm shrink-0">
                  {step.num}
                </span>
                <div className="space-y-1 pt-1.5">
                  <h4 className="text-sm font-bold text-gray-900 leading-none">{step.title}</h4>
                  <p className="text-xs text-gray-500 leading-normal font-medium">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dealer Registration Form */}
        <div className="lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-8 shadow-xs premium-shadow">
          <div className="mb-6">
            <h3 className="font-serif text-xl font-bold text-gray-900">Dealer Partnership Inquiry</h3>
            <p className="text-[11px] text-gray-400 mt-1 font-semibold">
              Fill in your retail parameters below to check geographic eligibility.
            </p>
          </div>

          {success ? (
            <div className="text-center py-10 bg-emerald-50/50 border border-emerald-100 rounded-2xl space-y-3">
              <CheckCircle2 className="h-12 w-12 text-emerald-700 mx-auto" />
              <h4 className="font-serif text-lg font-bold text-gray-900">Application Received!</h4>
              <p className="text-xs text-gray-500 max-w-sm mx-auto font-medium">
                Thank you for applying. We have sent a copy of the dealership terms to your email. Our sales agent will reach out shortly.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="px-5 py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 cursor-pointer focus:outline-none"
              >
                Apply Another Location
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Full Name</label>
                  <input
                    type="text"
                    {...register('name')}
                    placeholder="e.g. Ramesh Patil"
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                  />
                  {errors.name && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.name.message}</span>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Shop / Company Entity</label>
                  <input
                    type="text"
                    {...register('companyName')}
                    placeholder="e.g. Patil Organics &amp; Retail"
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
                    placeholder="e.g. ramesh@patilretail.com"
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
                  <label className="text-xs font-bold text-gray-700">Select State</label>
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
                  <label className="text-xs font-bold text-gray-700">City / District</label>
                  <input
                    type="text"
                    {...register('city')}
                    placeholder="e.g. Pune"
                    className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
                  />
                  {errors.city && (
                    <span className="text-[10px] text-red-500 font-semibold">{errors.city.message}</span>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Shop Size &amp; Sourcing Requirements</label>
                <textarea
                  rows={4}
                  {...register('message')}
                  placeholder="Tell us about your retail shop size (sq. ft.), daily footfall, and monthly basmati/dal tonnage needs."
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
                <span>{loading ? 'Submitting Application...' : 'Submit Dealer Application'}</span>
              </button>
            </form>
          )}
        </div>

      </section>
    </div>
  );
};
export default DealerPortalContent;
