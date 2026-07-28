'use client';

import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Check, X, ShieldAlert, Award, FileText, BookmarkCheck } from 'lucide-react';
import Toast from '@/components/ui/Toast';
import { formatDate } from '@/lib/utils';
import { Modal } from '@/components/ui/Modal';

interface Dealer {
  id: string;
  name: string;
  companyName: string;
  email: string;
  phone: string;
  state: string;
  city: string;
  message: string;
  status: string;
  createdAt: string;
}

interface Distributor {
  id: string;
  name: string;
  companyName: string;
  email: string;
  phone: string;
  state: string;
  city: string;
  investmentRange: string;
  experience: string;
  message: string;
  status: string;
  createdAt: string;
}

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

interface Subscriber {
  id: string;
  email: string;
  active: boolean;
  createdAt: string;
}

interface AdminInquiriesManagerProps {
  dealers: Dealer[];
  distributors: Distributor[];
  contacts: Contact[];
  subscribers: Subscriber[];
}

export const AdminInquiriesManager: React.FC<AdminInquiriesManagerProps> = ({
  dealers: initialDealers,
  distributors: initialDistributors,
  contacts: initialContacts,
  subscribers,
}) => {
  const [dealers, setDealers] = useState<Dealer[]>(initialDealers);
  const [distributors, setDistributors] = useState<Distributor[]>(initialDistributors);
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);

  // Sync state with incoming real-time server props
  useEffect(() => {
    setDealers(initialDealers);
  }, [initialDealers]);

  useEffect(() => {
    setDistributors(initialDistributors);
  }, [initialDistributors]);

  useEffect(() => {
    setContacts(initialContacts);
  }, [initialContacts]);

  const [activeTab, setActiveTab] = useState<'dealers' | 'distributors' | 'contacts' | 'subscribers'>('dealers');
  const [selectedInquiry, setSelectedInquiry] = useState<any | null>(null);
  
  // Feedback states
  const [actionLoading, setActionLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const handleStatusUpdate = async (id: string, type: 'dealer' | 'distributor', status: 'APPROVED' | 'REJECTED') => {
    setActionLoading(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, type, status }),
      });

      const result = await res.json();

      if (res.ok) {
        setToastMsg(`Request marked as ${status} successfully.`);
        setToastType('success');

        if (type === 'dealer') {
          setDealers(dealers.map(d => (d.id === id ? { ...d, status } : d)));
        } else {
          setDistributors(distributors.map(d => (d.id === id ? { ...d, status } : d)));
        }

        if (selectedInquiry && selectedInquiry.id === id) {
          setSelectedInquiry({ ...selectedInquiry, status });
        }
      } else {
        setToastMsg(result.error || 'Failed to update status.');
        setToastType('error');
      }
    } catch (error) {
      setToastMsg('Network connection error.');
      setToastType('error');
    } finally {
      setActionLoading(false);
    }
  };

  const tabs = [
    { id: 'dealers', label: 'Dealers Applied', count: dealers.length },
    { id: 'distributors', label: 'Distributors', count: distributors.length },
    { id: 'contacts', label: 'Messages', count: contacts.length },
    { id: 'subscribers', label: 'Newsletter', count: subscribers.length },
  ];

  return (
    <div className="space-y-6">
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      {/* Tabs Selector Bar */}
      <div className="flex border-b border-gray-100 overflow-x-auto py-1 gap-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-3.5 text-xs font-extrabold uppercase tracking-wider relative transition-colors cursor-pointer shrink-0 focus:outline-none ${
              activeTab === tab.id
                ? 'text-emerald-800'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <span>{tab.label}</span>
            <span className={`ml-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${
              activeTab === tab.id ? 'bg-emerald-50 text-emerald-800' : 'bg-gray-100 text-gray-400'
            }`}>
              {tab.count}
            </span>
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-800 rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Grid Table Container */}
      <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-xs premium-shadow">
        
        {/* dealers list */}
        {activeTab === 'dealers' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Dealer Name</th>
                  <th className="px-6 py-4">Shop / Company</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Phone / Email</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
                {dealers.map(d => (
                  <tr key={d.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedInquiry(d)}
                        className="font-bold text-gray-900 hover:text-emerald-800 hover:underline cursor-pointer focus:outline-none"
                      >
                        {d.name}
                      </button>
                      <span className="text-[10px] text-gray-400 block mt-0.5">{formatDate(d.createdAt)}</span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-emerald-850">{d.companyName}</td>
                    <td className="px-6 py-4 text-xs font-semibold">{d.city}, {d.state}</td>
                    <td className="px-6 py-4 text-xs font-semibold">
                      <span className="block">{d.phone}</span>
                      <span className="text-gray-400 block mt-0.5">{d.email}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        d.status === 'PENDING'
                          ? 'bg-amber-50 text-amber-700'
                          : d.status === 'APPROVED'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-red-50 text-red-700'
                      }`}>
                        {d.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-1 shrink-0">
                      {d.status === 'PENDING' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(d.id, 'dealer', 'APPROVED')}
                            disabled={actionLoading}
                            className="inline-flex p-1.5 rounded-lg border border-gray-200 text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                            title="Approve Partnership"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(d.id, 'dealer', 'REJECTED')}
                            disabled={actionLoading}
                            className="inline-flex p-1.5 rounded-lg border border-gray-200 text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                            title="Reject Request"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {dealers.length === 0 && <p className="text-center py-12 text-xs text-gray-400">No applications registered.</p>}
          </div>
        )}

        {/* distributors list */}
        {activeTab === 'distributors' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Distributor</th>
                  <th className="px-6 py-4">Investment Range</th>
                  <th className="px-6 py-4">Experience</th>
                  <th className="px-6 py-4">Target Market</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
                {distributors.map(d => (
                  <tr key={d.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedInquiry(d)}
                        className="font-bold text-gray-900 hover:text-emerald-800 hover:underline cursor-pointer focus:outline-none"
                      >
                        {d.name}
                      </button>
                      <span className="block text-[10px] text-gray-400 mt-0.5">{d.companyName}</span>
                    </td>
                    <td className="px-6 py-4 text-xs font-bold text-emerald-850">{d.investmentRange}</td>
                    <td className="px-6 py-4 text-xs font-semibold">{d.experience}</td>
                    <td className="px-6 py-4 text-xs font-semibold">{d.city}, {d.state}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        d.status === 'PENDING'
                          ? 'bg-amber-50 text-amber-700'
                          : d.status === 'APPROVED'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-red-50 text-red-700'
                      }`}>
                        {d.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-1">
                      {d.status === 'PENDING' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(d.id, 'distributor', 'APPROVED')}
                            disabled={actionLoading}
                            className="inline-flex p-1.5 rounded-lg border border-gray-200 text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(d.id, 'distributor', 'REJECTED')}
                            disabled={actionLoading}
                            className="inline-flex p-1.5 rounded-lg border border-gray-200 text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {distributors.length === 0 && <p className="text-center py-12 text-xs text-gray-400">No applications registered.</p>}
          </div>
        )}

        {/* contacts list */}
        {activeTab === 'contacts' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Sender</th>
                  <th className="px-6 py-4">Phone / Email</th>
                  <th className="px-6 py-4">Subject Topic</th>
                  <th className="px-6 py-4">Log Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
                {contacts.map(c => (
                  <tr key={c.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedInquiry(c)}
                        className="font-bold text-gray-900 hover:text-emerald-800 hover:underline cursor-pointer focus:outline-none"
                      >
                        {c.name}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-xs font-semibold">
                      <span className="block">{c.phone}</span>
                      <span className="text-gray-450 block mt-0.5">{c.email}</span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-emerald-850 truncate max-w-xs">{c.subject}</td>
                    <td className="px-6 py-4 text-xs font-semibold">{formatDate(c.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {contacts.length === 0 && <p className="text-center py-12 text-xs text-gray-400">No messages logged.</p>}
          </div>
        )}

        {/* subscribers list */}
        {activeTab === 'subscribers' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Subscriber Email Address</th>
                  <th className="px-6 py-4">Subscription Status</th>
                  <th className="px-6 py-4">Subscribed Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
                {subscribers.map(s => (
                  <tr key={s.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-900">{s.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                        s.active ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {s.active ? 'ACTIVE' : 'INACTIVE'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-semibold">{formatDate(s.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {subscribers.length === 0 && <p className="text-center py-12 text-xs text-gray-400">No subscribers catalogued.</p>}
          </div>
        )}

      </div>

      {/* Inquiry Detail View Drawer/Modal */}
      <Modal
        isOpen={selectedInquiry !== null}
        onClose={() => setSelectedInquiry(null)}
        title="Inquiry Details"
      >
        {selectedInquiry && (
          <div className="space-y-6 text-sm">
            {/* Header info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-gray-50 pb-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-gray-400 uppercase">Applicant / Sender</span>
                <span className="block font-bold text-gray-900 text-base">{selectedInquiry.name}</span>
              </div>
              
              {selectedInquiry.companyName && (
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Entity</span>
                  <span className="block font-bold text-emerald-800 text-base">{selectedInquiry.companyName}</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Phone className="h-4.5 w-4.5 text-gray-400 shrink-0" />
                <span className="font-semibold text-gray-700">{selectedInquiry.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4.5 w-4.5 text-gray-400 shrink-0" />
                <span className="font-semibold text-gray-700">{selectedInquiry.email}</span>
              </div>
            </div>

            {selectedInquiry.city && (
              <div className="flex items-center space-x-2">
                <MapPin className="h-4.5 w-4.5 text-gray-400 shrink-0" />
                <span className="font-semibold text-gray-700">
                  {selectedInquiry.city}, {selectedInquiry.state}
                </span>
              </div>
            )}

            {/* Distributor specific fields */}
            {selectedInquiry.investmentRange && (
              <div className="grid grid-cols-2 gap-4 bg-gray-50/50 p-4 border border-gray-100 rounded-2xl">
                <div>
                  <span className="text-[9px] font-bold text-gray-400 uppercase block">Investment</span>
                  <span className="text-xs font-bold text-gray-900">{selectedInquiry.investmentRange}</span>
                </div>
                <div>
                  <span className="text-[9px] font-bold text-gray-400 uppercase block">Experience</span>
                  <span className="text-xs font-bold text-gray-900">{selectedInquiry.experience}</span>
                </div>
              </div>
            )}

            {/* Message Body */}
            <div className="space-y-1.5 border-t border-gray-50 pt-4">
              <span className="text-[10px] font-bold text-gray-400 uppercase block">
                {selectedInquiry.subject ? `Subject: ${selectedInquiry.subject}` : 'Message Details'}
              </span>
              <p className="p-4 bg-gray-50 rounded-2xl text-xs text-gray-600 leading-relaxed font-semibold italic border border-gray-100">
                &ldquo;{selectedInquiry.message}&rdquo;
              </p>
            </div>

            {/* Status approvals controls */}
            {selectedInquiry.status && (
              <div className="border-t border-gray-50 pt-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase block">Current Status</span>
                  <span className="text-xs font-bold text-gray-900 mt-0.5 block">{selectedInquiry.status}</span>
                </div>
                {selectedInquiry.status === 'PENDING' && (
                  <div className="flex space-x-2.5">
                    <button
                      onClick={() => handleStatusUpdate(selectedInquiry.id, activeTab === 'dealers' ? 'dealer' : 'distributor', 'APPROVED')}
                      disabled={actionLoading}
                      className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1 cursor-pointer focus:outline-none shadow-sm"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Approve Onboarding</span>
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(selectedInquiry.id, activeTab === 'dealers' ? 'dealer' : 'distributor', 'REJECTED')}
                      disabled={actionLoading}
                      className="px-4 py-2.5 border border-red-200 text-red-600 rounded-xl text-xs font-bold hover:bg-red-50 cursor-pointer focus:outline-none"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Defer</span>
                    </button>
                  </div>
                )}
              </div>
            )}

          </div>
        )}
      </Modal>
    </div>
  );
};
export default AdminInquiriesManager;
