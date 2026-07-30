'use client';

import React from 'react';
import { Certificate } from '@/data/mockData';
import { X, Award, Printer, Download, CheckCircle2, ShieldCheck, QrCode } from 'lucide-react';

interface CertificateModalProps {
  certificate: Certificate | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CertificateModal({ certificate, isOpen, onClose }: CertificateModalProps) {
  if (!isOpen || !certificate) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden relative text-slate-100 flex flex-col max-h-[90vh]">
        {/* Top Toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-white text-base">Verified Course Completion Certificate</h3>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-indigo-600/30"
            >
              <Printer className="w-4 h-4" /> Download / Print PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Display Area */}
        <div className="p-8 overflow-y-auto bg-slate-950 flex justify-center">
          <div
            id="printable-certificate"
            className="w-full max-w-3xl aspect-[1.414/1] bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 border-8 border-double border-amber-500/40 rounded-2xl p-8 md:p-12 relative flex flex-col justify-between shadow-2xl overflow-hidden"
          >
            {/* Background Seal Watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <Award className="w-96 h-96 text-amber-400" />
            </div>

            {/* Top Certificate Header */}
            <div className="text-center space-y-2 relative z-10">
              <div className="flex items-center justify-center gap-2 text-amber-400 font-bold uppercase tracking-widest text-xs">
                <Award className="w-5 h-5" /> EduNexus Academy of Technology
              </div>
              <h1 className="font-extrabold text-2xl md:text-4xl tracking-tight text-white uppercase font-serif">
                Certificate of Completion
              </h1>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-medium">
                This is to certify that
              </p>
            </div>

            {/* Recipient Name */}
            <div className="text-center my-6 relative z-10">
              <div className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 font-serif tracking-wide border-b-2 border-amber-500/30 pb-2 inline-block px-8">
                {certificate.studentName}
              </div>
            </div>

            {/* Body Description */}
            <div className="text-center max-w-xl mx-auto space-y-2 relative z-10">
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                has successfully fulfilled all curriculum requirements, assessments, and practical exercises for the online course:
              </p>
              <h3 className="text-xl md:text-2xl font-extrabold text-indigo-300">
                {certificate.courseName}
              </h3>
            </div>

            {/* Signatures & Stamps */}
            <div className="grid grid-cols-3 items-end pt-8 border-t border-slate-800/80 relative z-10 text-xs">
              {/* Issue Date */}
              <div className="text-left space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 block">Issue Date</span>
                <span className="font-bold text-slate-200">{certificate.issueDate}</span>
                <span className="text-[10px] text-slate-500 block font-mono">ID: {certificate.certificateNumber}</span>
              </div>

              {/* Verified Stamp */}
              <div className="text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 p-0.5 shadow-lg shadow-amber-500/20 mb-1">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center border border-amber-500/50">
                    <ShieldCheck className="w-8 h-8 text-amber-400" />
                  </div>
                </div>
                <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Official Seal</span>
              </div>

              {/* Instructor Signature */}
              <div className="text-right space-y-1">
                <div className="font-serif italic text-lg text-amber-300 border-b border-slate-700 inline-block pb-0.5 px-4">
                  {certificate.instructorName}
                </div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">Lead Instructor</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
