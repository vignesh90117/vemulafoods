'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import Toast from '@/components/ui/Toast';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const ContactPageContent: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        setSuccess(true);
        setToastMsg('Message sent successfully! Check your email.');
        setToastType('success');
        reset();
      } else {
        setToastMsg(result.error || 'Failed to send message.');
        setToastType('error');
      }
    } catch (error) {
      setToastMsg('Network connection error. Try again.');
      setToastType('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      {/* Corporate Info Columns */}
      <div className="lg:col-span-5 space-y-8">
        
        {/* Contact details */}
        <div className="space-y-4">
          <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest block">
            Direct Reach
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
            Corporate Headquarters
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed font-medium">
            Contact our corporate helpdesk, retail sales office, or factory administration directly.
          </p>
        </div>

        <div className="space-y-6">
          {/* Address */}
          <div className="flex items-start space-x-4">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 text-emerald-800">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="space-y-1 pt-1.5">
              <h4 className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">Corporate Plant Address</h4>
              <p className="text-sm text-gray-700 font-medium">
                Vemula Foods Processing Plant, NH-5 Road, Guntur District, Andhra Pradesh, India - 522001
              </p>
            </div>
          </div>

          {/* Phones */}
          <div className="flex items-start space-x-4">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 text-emerald-800">
              <Phone className="h-5 w-5" />
            </div>
            <div className="space-y-1 pt-1.5">
              <h4 className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">Corporate Contact Lines</h4>
              <p className="text-sm text-gray-700 font-semibold">
                Helpline: +91 63018 70343
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start space-x-4">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 text-emerald-800">
              <Mail className="h-5 w-5" />
            </div>
            <div className="space-y-1 pt-1.5">
              <h4 className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">Digital Support Inbox</h4>
              <p className="text-sm text-gray-700 font-semibold">
                General: info@vemulafoods.com<br />
                Sales: sales@vemulafoods.com
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="flex items-start space-x-4">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 text-emerald-800">
              <Clock className="h-5 w-5" />
            </div>
            <div className="space-y-1 pt-1.5">
              <h4 className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">Business Office Hours</h4>
              <p className="text-sm text-gray-700 font-semibold">
                Monday - Friday: 09:00 AM - 06:00 PM IST<br />
                Saturday: 09:00 AM - 01:00 PM IST
              </p>
            </div>
          </div>
        </div>

        {/* Custom SVG Maps Embed */}
        <div className="h-64 w-full bg-gray-50 border border-gray-100 rounded-3xl overflow-hidden relative shadow-xs">
          <svg className="absolute inset-0 w-full h-full opacity-65" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="200" fill="#fcfcfc"/>
            <path d="M 0 50 Q 150 150, 400 50" stroke="#a5d6a7" strokeWidth="2" strokeDasharray="5,5"/>
            <path d="M 0 100 Q 200 50, 400 100" stroke="#a5d6a7" strokeWidth="2"/>
            <path d="M 100 0 Q 200 200, 300 0" stroke="#a5d6a7" strokeWidth="1"/>
            <circle cx="200" cy="95" r="10" fill="#D4A017" opacity="0.3"/>
            <circle cx="200" cy="95" r="5" fill="#2E7D32"/>
            <text x="200" y="120" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#2E7D32" textAnchor="middle">Vemula Foods Plant</text>
          </svg>
          <div className="absolute right-4 bottom-4 px-3 py-1.5 rounded-lg bg-emerald-800/95 backdrop-blur-xs text-[10px] font-bold text-white shadow-sm border border-emerald-700/20">
            📍 Guntur NH-5 Highway Bypass
          </div>
        </div>

      </div>

      {/* Message Submission Form */}
      <div className="lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-8 shadow-xs premium-shadow">
        <div className="mb-6">
          <h3 className="font-serif text-xl font-bold text-gray-900">Send an Inquiry</h3>
          <p className="text-[11px] text-gray-400 mt-1 font-semibold">
            Fill in the form below and our team will get back to you within 24 hours.
          </p>
        </div>

        {success ? (
          <div className="text-center py-10 bg-emerald-50/50 border border-emerald-100 rounded-2xl space-y-3">
            <CheckCircle2 className="h-12 w-12 text-emerald-700 mx-auto" />
            <h4 className="font-serif text-lg font-bold text-gray-900">Message Dispatched!</h4>
            <p className="text-xs text-gray-500 max-w-sm mx-auto font-medium">
              Thank you for writing to us. We have received your query and sent a confirmation log to your email.
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="px-5 py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 cursor-pointer focus:outline-none"
            >
              Send Another Query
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
                  placeholder="e.g. Anil Kumar"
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

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Email Address</label>
              <input
                type="email"
                {...register('email')}
                placeholder="e.g. anil@gmail.com"
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
              />
              {errors.email && (
                <span className="text-[10px] text-red-500 font-semibold">{errors.email.message}</span>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Subject Topic</label>
              <input
                type="text"
                {...register('subject')}
                placeholder="e.g. Crop sample request / Hotel supply quote"
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
              />
              {errors.subject && (
                <span className="text-[10px] text-red-500 font-semibold">{errors.subject.message}</span>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Message details</label>
              <textarea
                rows={5}
                {...register('message')}
                placeholder="Enter details of your query..."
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
              <span>{loading ? 'Sending message...' : 'Send Message'}</span>
            </button>
          </form>
        )}
      </div>

    </div>
  );
};
export default ContactPageContent;
