'use client';

import React, { useState } from 'react';
import { useCourseContext } from '@/context/CourseContext';
import { Course, Enrollment, Payment } from '@/data/mockData';
import {
  X,
  CreditCard,
  QrCode,
  Building2,
  Wallet,
  CheckCircle2,
  Tag,
  ShieldCheck,
  Printer,
  Download,
  Calendar,
  Sparkles,
} from 'lucide-react';

interface EnrollmentModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function EnrollmentModal({ course, isOpen, onClose }: EnrollmentModalProps) {
  const { enrollInCourse, currentStudent } = useCourseContext();

  const [step, setStep] = useState<'checkout' | 'success'>('checkout');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking' | 'Wallet'>('UPI');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponMsg, setCouponMsg] = useState('');

  const [resultData, setResultData] = useState<{ enrollment: Enrollment; payment: Payment } | null>(null);

  if (!isOpen || !course) return null;

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'SKILL20') {
      setAppliedCoupon('SKILL20');
      setCouponMsg('🎉 20% Discount Coupon Applied!');
    } else {
      setCouponMsg('❌ Invalid Coupon Code. Try "SKILL20"');
    }
  };

  const discount = appliedCoupon === 'SKILL20' ? Math.round(course.fee * 0.2) : 0;
  const baseFee = course.fee - discount;
  const gstAmount = Math.round(baseFee * 0.18);
  const totalAmount = baseFee + gstAmount;

  const handleConfirmEnrollment = () => {
    try {
      const res = enrollInCourse(course.courseId, paymentMethod, appliedCoupon);
      setResultData(res);
      setStep('success');
    } catch (e: any) {
      alert(e.message || 'Payment processing failed');
    }
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden relative text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-lg text-white">
              {step === 'checkout' ? 'Course Enrollment & Payment Gateway' : 'Enrollment Receipt'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'checkout' ? (
          <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
            {/* Course Summary Card */}
            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                  Course ID: {course.courseId}
                </span>
                <h4 className="font-bold text-white text-base mt-1">{course.courseName}</h4>
                <p className="text-xs text-slate-400 mt-0.5">Instructor: {course.instructorName} • {course.duration}</p>
              </div>
              <div className="text-right sm:text-right shrink-0">
                <div className="text-xl font-extrabold text-emerald-400">₹{course.fee.toLocaleString()}</div>
                <div className="text-[10px] text-slate-400">{course.availableSeats} seats remaining</div>
              </div>
            </div>

            {/* Coupon Code Input */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">Have a Discount Coupon?</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Enter coupon (e.g. SKILL20)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full bg-slate-800 text-xs text-slate-100 placeholder-slate-500 uppercase pl-9 pr-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors"
                >
                  Apply
                </button>
              </div>
              {couponMsg && (
                <div className={`text-xs font-medium ${appliedCoupon ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {couponMsg}
                </div>
              )}
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-300">Select Payment Method</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'UPI', label: 'UPI (GPay/Paytm)', icon: QrCode },
                  { id: 'Credit Card', label: 'Credit Card', icon: CreditCard },
                  { id: 'Debit Card', label: 'Debit Card', icon: CreditCard },
                  { id: 'Net Banking', label: 'Net Banking', icon: Building2 },
                  { id: 'Wallet', label: 'Wallets', icon: Wallet },
                ].map((m) => {
                  const Icon = m.icon;
                  const selected = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id as any)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                        selected
                          ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300 font-bold'
                          : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="text-xs">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fee Breakdown */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Base Course Fee</span>
                <span>₹{course.fee.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Coupon Discount (SKILL20)</span>
                  <span>-₹{discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>GST (18%)</span>
                <span>+₹{gstAmount.toLocaleString()}</span>
              </div>
              <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-sm text-white">
                <span>Total Amount Payable</span>
                <span className="text-emerald-400">₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={handleConfirmEnrollment}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all"
            >
              <ShieldCheck className="w-5 h-5" /> Pay ₹{totalAmount.toLocaleString()} & Confirm Enrollment
            </button>
          </div>
        ) : (
          /* Enrollment Success Receipt */
          <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 animate-bounce" />
              </div>
              <h4 className="text-xl font-extrabold text-white">Enrollment Successful!</h4>
              <p className="text-xs text-slate-400">Your payment has been processed and your seat is reserved.</p>
            </div>

            {resultData && (
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4 pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-slate-500 block">Enrollment ID</span>
                    <span className="font-mono font-bold text-indigo-400 text-sm">{resultData.enrollment.enrollmentId}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Transaction Reference</span>
                    <span className="font-mono font-semibold text-slate-300">{resultData.payment.transactionRef}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Student Name</span>
                    <span className="font-semibold text-slate-200">{resultData.enrollment.studentName}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Enrollment Date</span>
                    <span className="font-semibold text-slate-200">{resultData.enrollment.enrollmentDate}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Payment Method</span>
                    <span className="font-semibold text-slate-200">{resultData.payment.paymentMethod}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Payment Status</span>
                    <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded text-[10px]">
                      {resultData.payment.status}
                    </span>
                  </div>
                </div>

                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-slate-400">
                    <span>Course Name</span>
                    <span className="font-semibold text-slate-200">{resultData.enrollment.courseName}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Total Amount Paid</span>
                    <span className="font-bold text-emerald-400 text-sm">₹{resultData.payment.amount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrintReceipt}
                className="flex-1 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Printer className="w-4 h-4" /> Print / Save Invoice PDF
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors"
              >
                Go to My Courses
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
