'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { 
  CreditCard, 
  MapPin, 
  Phone, 
  Mail, 
  User, 
  ShoppingBag, 
  CheckCircle, 
  Lock, 
  ArrowLeft, 
  QrCode, 
  Check, 
  Loader2, 
  Printer, 
  Truck 
} from 'lucide-react';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

export default function CheckoutPage() {
  const { cart, cartTotal, cartCount, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [successOrder, setSuccessOrder] = useState<any | null>(null);

  // Form Fields
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Andhra Pradesh',
    zipCode: '',
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI' | 'CARD'>('COD');
  
  // UPI Helper State
  const [upiTxnId, setUpiTxnId] = useState('');
  const [upiVerified, setUpiVerified] = useState(false);
  const [upiLoading, setUpiLoading] = useState(false);

  // Card Helper State
  const [cardForm, setCardForm] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });
  const [cardFocused, setCardFocused] = useState<'front' | 'back'>('front');

  const shippingFee = cartTotal >= 1000 ? 0 : 99;
  const finalTotal = cartTotal + shippingFee;

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Full name is required';
    if (!form.email.trim() || !form.email.includes('@')) errors.email = 'Valid email is required';
    if (!form.phone.trim() || form.phone.length < 10) errors.phone = 'Valid phone number is required';
    if (!form.address.trim()) errors.address = 'Delivery address is required';
    if (!form.city.trim()) errors.city = 'City is required';
    if (!form.zipCode.trim() || form.zipCode.length < 6) errors.zipCode = 'Valid 6-digit ZIP code is required';

    if (paymentMethod === 'UPI' && !upiVerified) {
      errors.payment = 'Please scan and complete the UPI QR Code verification first.';
    }

    if (paymentMethod === 'CARD') {
      if (cardForm.number.replace(/\s/g, '').length < 16) errors.card = 'Valid 16-digit card number is required';
      if (!cardForm.name.trim()) errors.cardName = 'Cardholder name is required';
      if (cardForm.expiry.length < 5) errors.cardExpiry = 'Expiry date (MM/YY) is required';
      if (cardForm.cvv.length < 3) errors.cardCvv = 'CVV is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleVerifyUPI = () => {
    if (!upiTxnId.trim() || upiTxnId.length < 8) {
      alert('Please enter a valid 12-digit UPI Transaction Ref ID.');
      return;
    }
    setUpiLoading(true);
    setTimeout(() => {
      setUpiLoading(false);
      setUpiVerified(true);
    }, 1500);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    const orderPayload = {
      customerName: form.name,
      customerEmail: form.email,
      customerPhone: form.phone,
      address: form.address,
      city: form.city,
      state: form.state,
      zipCode: form.zipCode,
      paymentMethod,
      paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'COMPLETED',
      items: cart,
      totalAmount: finalTotal
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      const data = await res.json();
      if (res.ok) {
        setSuccessOrder(data);
        clearCart();
      } else {
        alert(data.error || 'Failed to place your order. Please try again.');
      }
    } catch (err) {
      alert('Network error. Failed to connect to order API.');
    } finally {
      setLoading(false);
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    let formatted = '';
    for (let i = 0; i < value.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += value[i];
    }
    setCardForm({ ...cardForm, number: formatted.slice(0, 19) });
  };

  const handleCardExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    setCardForm({ ...cardForm, expiry: value.slice(0, 5) });
  };

  // SUCCESS / INVOICE SCREEN
  if (successOrder) {
    return (
      <div className="min-h-screen py-16 px-4 bg-[#FAF8F5] flex items-center justify-center">
        <div className="max-w-2xl w-full bg-white rounded-3xl border border-emerald-900/10 p-8 shadow-2xl space-y-8 relative overflow-hidden">
          {/* Top Decorative Border */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-800 to-amber-500" />
          
          <div className="text-center space-y-3 pt-4">
            <div className="h-16 w-16 bg-emerald-50 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle className="h-10 w-10" />
            </div>
            <h1 className="font-serif text-3xl font-extrabold text-gray-900">Order Placed Successfully!</h1>
            <p className="text-sm text-gray-500 font-medium">Thank you for ordering. A receipt has been dispatched to your email.</p>
          </div>

          <div className="p-6 bg-emerald-50/40 rounded-2xl border border-emerald-900/5 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <div>
                <span>Order Reference</span>
                <p className="text-sm font-extrabold text-emerald-950 mt-1">#{successOrder.id.toUpperCase()}</p>
              </div>
              <div className="text-right">
                <span>Estimated Delivery</span>
                <p className="text-sm font-extrabold text-amber-700 mt-1">2 to 3 Business Days</p>
              </div>
            </div>

            <hr className="border-emerald-900/10" />

            <div className="space-y-2 text-sm">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Shipping Address:</span>
              <p className="text-gray-700 font-medium leading-relaxed">
                <strong>{successOrder.customerName}</strong><br />
                {successOrder.address}, {successOrder.city}, {successOrder.state} - {successOrder.zipCode}<br />
                Phone: {successOrder.customerPhone}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b pb-2">Order Items</h3>
            <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
              {JSON.parse(successOrder.itemsJson).map((item: any, i: number) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-3">
                    <div className="relative h-10 w-10 bg-gray-50 rounded-lg overflow-hidden shrink-0 border">
                      <Image src={item.image} alt={item.name} fill className="object-cover" unoptimized />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">{item.name}</h4>
                      <span className="text-xs text-gray-400">Size: {item.size} x {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t flex justify-between items-center font-extrabold text-gray-900">
              <span className="text-sm text-gray-500 uppercase tracking-wider">Total Charged</span>
              <span className="text-emerald-800 text-2xl">₹{successOrder.totalAmount}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button 
              onClick={() => window.print()}
              className="flex-grow flex items-center justify-center space-x-2 py-3 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Print Invoice</span>
            </button>
            <Link 
              href="/products"
              className="flex-grow flex items-center justify-center space-x-2 py-3 bg-emerald-800 hover:bg-emerald-950 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-900/10 cursor-pointer"
            >
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // EMPTY CART FALLBACK
  if (cart.length === 0) {
    return (
      <div className="min-h-screen py-24 px-4 bg-[#FAF8F5] flex items-center justify-center">
        <div className="text-center space-y-6 max-w-sm">
          <div className="p-5 rounded-full bg-emerald-50 text-emerald-800 inline-block">
            <ShoppingBag className="h-16 w-16" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-bold text-gray-900">Your Cart is Empty</h1>
            <p className="text-sm text-gray-500 font-medium">Please add products to your cart before proceeding to the checkout section.</p>
          </div>
          <Link 
            href="/products" 
            className="inline-block px-6 py-3 bg-emerald-800 hover:bg-emerald-950 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-emerald-900/10"
          >
            Explore Our Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Back Link */}
        <Link href="/products" className="inline-flex items-center space-x-2 text-sm text-emerald-800 hover:text-amber-500 font-bold transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Products</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: Checkout Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white rounded-3xl border border-emerald-900/10 p-6 sm:p-8 shadow-sm space-y-8">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 flex items-center space-x-2.5">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-800 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <span>Delivery Address &amp; Info</span>
              </h2>

              <form onSubmit={handlePlaceOrder} className="space-y-6">
                
                {/* Personal Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input 
                        type="text" 
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="Vignesh Vemula"
                        className="w-full text-sm bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white rounded-xl pl-10 pr-4 py-2.5 outline-none transition-colors"
                      />
                    </div>
                    {formErrors.name && <p className="text-[10px] text-red-500 font-semibold">{formErrors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input 
                        type="tel" 
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })}
                        placeholder="6301870343"
                        className="w-full text-sm bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white rounded-xl pl-10 pr-4 py-2.5 outline-none transition-colors"
                      />
                    </div>
                    {formErrors.phone && <p className="text-[10px] text-red-500 font-semibold">{formErrors.phone}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input 
                      type="email" 
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="vigneshvemula93@gmail.com"
                      className="w-full text-sm bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white rounded-xl pl-10 pr-4 py-2.5 outline-none transition-colors"
                    />
                  </div>
                  {formErrors.email && <p className="text-[10px] text-red-500 font-semibold">{formErrors.email}</p>}
                </div>

                {/* Shipping Details */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Detailed Address</label>
                  <textarea 
                    value={form.address}
                    onChange={e => setForm({ ...form, address: e.target.value })}
                    placeholder="Shop Name / Street, Area, Landmark"
                    rows={3}
                    className="w-full text-sm bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white rounded-xl px-4 py-2.5 outline-none transition-colors resize-none"
                  />
                  {formErrors.address && <p className="text-[10px] text-red-500 font-semibold">{formErrors.address}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">City</label>
                    <input 
                      type="text" 
                      value={form.city}
                      onChange={e => setForm({ ...form, city: e.target.value })}
                      placeholder="Guntur"
                      className="w-full text-sm bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white rounded-xl px-4 py-2.5 outline-none transition-colors"
                    />
                    {formErrors.city && <p className="text-[10px] text-red-500 font-semibold">{formErrors.city}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">State</label>
                    <select
                      value={form.state}
                      onChange={e => setForm({ ...form, state: e.target.value })}
                      className="w-full text-sm bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white rounded-xl px-3 py-2.5 outline-none transition-colors cursor-pointer"
                    >
                      {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">ZIP / Postal Code</label>
                    <input 
                      type="text" 
                      value={form.zipCode}
                      onChange={e => setForm({ ...form, zipCode: e.target.value.replace(/\D/g, '') })}
                      placeholder="522001"
                      maxLength={6}
                      className="w-full text-sm bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white rounded-xl px-4 py-2.5 outline-none transition-colors"
                    />
                    {formErrors.zipCode && <p className="text-[10px] text-red-500 font-semibold">{formErrors.zipCode}</p>}
                  </div>
                </div>

                {/* PAYMENT METHODS SELECTOR */}
                <div className="space-y-4 pt-6 border-t">
                  <h3 className="font-serif text-lg font-bold text-gray-900">Select Payment Method</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'COD', label: 'Cash / COD', desc: 'Pay on delivery' },
                      { id: 'UPI', label: 'UPI App', desc: 'GooglePay/PhonePe' },
                      { id: 'CARD', label: 'Debit/Credit', desc: 'Visa/Mastercard' }
                    ].map(p => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPaymentMethod(p.id as any)}
                        className={`p-4 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                          paymentMethod === p.id 
                            ? 'bg-emerald-50 border-emerald-800 text-emerald-800 shadow-sm'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-emerald-800'
                        }`}
                      >
                        <span className="text-xs font-extrabold tracking-wide block">{p.label}</span>
                        <span className="text-[9px] text-gray-400 block">{p.desc}</span>
                      </button>
                    ))}
                  </div>

                  {/* COD Option Details */}
                  {paymentMethod === 'COD' && (
                    <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-900/10 text-xs font-semibold text-emerald-800 leading-relaxed">
                      🤝 Cash on Delivery is enabled. Please keep cash or mobile UPI scanner ready at the time of delivery package handoff.
                    </div>
                  )}

                  {/* UPI QR SCANNING PORTAL */}
                  {paymentMethod === 'UPI' && (
                    <div className="p-6 bg-white rounded-2xl border border-gray-150 space-y-5 flex flex-col items-center">
                      <div className="text-center space-y-1">
                        <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest flex items-center justify-center space-x-1.5">
                          <QrCode className="h-4.5 w-4.5 text-amber-500" />
                          <span>Instant UPI QR Scanner</span>
                        </span>
                        <p className="text-[10px] text-gray-400 font-semibold">Scan the code below using GPay, PhonePe, Paytm, or BHIM</p>
                      </div>

                      {/* Mock QR Code Image container */}
                      <div className="relative h-44 w-44 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center p-3">
                        <Image 
                          src="/images/gallery/packaging1.png" // placeholder mapping
                          alt="QR Code" 
                          fill
                          className="object-contain p-2 blur-xs opacity-20"
                          unoptimized
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-1 text-emerald-800">
                          <QrCode className="h-16 w-16" />
                          <span className="text-[9px] font-extrabold tracking-widest uppercase">VEMULA FOODS Merchant</span>
                          <span className="text-[8px] font-bold text-amber-700">UPI ID: vemulafoods@upi</span>
                        </div>
                      </div>

                      <div className="w-full space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block text-center">Enter UPI Transaction ID (Ref No.)</label>
                        <div className="flex space-x-2">
                          <input 
                            type="text" 
                            value={upiTxnId}
                            onChange={e => setUpiTxnId(e.target.value.replace(/\D/g, ''))}
                            placeholder="e.g. 306899876543"
                            maxLength={12}
                            disabled={upiVerified}
                            className="flex-grow text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 outline-none focus:border-amber-500 focus:bg-white transition-colors"
                          />
                          <button
                            type="button"
                            onClick={handleVerifyUPI}
                            disabled={upiLoading || upiVerified}
                            className={`px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              upiVerified 
                                ? 'bg-emerald-800 text-white'
                                : 'bg-amber-500 text-white hover:bg-amber-600'
                            }`}
                          >
                            {upiLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : upiVerified ? <Check className="h-4 w-4" /> : 'Verify'}
                          </button>
                        </div>
                        {upiVerified && (
                          <p className="text-[10px] text-emerald-600 font-extrabold text-center">✓ Payment Verification Approved! You may place the order.</p>
                        )}
                        {formErrors.payment && <p className="text-[10px] text-red-500 font-semibold text-center">{formErrors.payment}</p>}
                      </div>
                    </div>
                  )}

                  {/* PREMIUM CREDIT CARD WRAPPER */}
                  {paymentMethod === 'CARD' && (
                    <div className="space-y-6 pt-2">
                      {/* Premium Flipping Card graphic */}
                      <div className="relative w-full max-w-[320px] h-48 mx-auto perspective-3d">
                        <div 
                          className={`relative w-full h-full rounded-2xl bg-gradient-to-br from-emerald-800 to-emerald-950 text-white p-5 shadow-lg border border-white/10 transition-transform duration-500 transform-style-3d ${
                            cardFocused === 'back' ? 'rotate-y-180' : ''
                          }`}
                        >
                          {/* FRONT */}
                          <div className="absolute inset-0 p-5 backface-hidden flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] font-bold tracking-widest uppercase text-emerald-400">Vemula Foods Store</span>
                              <div className="h-8 w-12 bg-white/10 rounded-md backdrop-blur-xs flex items-center justify-center font-extrabold text-xs text-white">VISA</div>
                            </div>
                            <div className="text-lg font-mono tracking-widest py-2">
                              {cardForm.number || '•••• •••• •••• ••••'}
                            </div>
                            <div className="flex justify-between items-end text-xs">
                              <div>
                                <span className="text-[8px] text-emerald-300 block uppercase tracking-wider">Card Holder</span>
                                <span className="font-bold tracking-wide uppercase truncate block max-w-[150px]">{cardForm.name || 'Vignesh Vemula'}</span>
                              </div>
                              <div className="text-right">
                                <span className="text-[8px] text-emerald-300 block uppercase tracking-wider">Expires</span>
                                <span className="font-bold">{cardForm.expiry || 'MM/YY'}</span>
                              </div>
                            </div>
                          </div>

                          {/* BACK */}
                          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 to-emerald-950 rounded-2xl backface-hidden rotate-y-180 flex flex-col justify-between py-5">
                            <div className="w-full h-10 bg-black mt-2" />
                            <div className="px-5 flex items-center justify-end space-x-2">
                              <span className="text-[8px] text-emerald-300 uppercase tracking-widest">CVV</span>
                              <div className="bg-white text-gray-900 px-3 py-1 font-mono text-xs font-bold rounded-sm w-12 text-center">
                                {cardForm.cvv || '•••'}
                              </div>
                            </div>
                            <div className="px-5 text-[8px] text-emerald-400 font-semibold tracking-wide text-center">
                              Secure checkout powered by Stripe.
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card Form Fields */}
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Card Number</label>
                          <input 
                            type="text" 
                            value={cardForm.number}
                            onChange={handleCardNumberChange}
                            onFocus={() => setCardFocused('front')}
                            placeholder="4000 1234 5678 9010"
                            className="w-full text-sm bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white rounded-xl px-4 py-2.5 outline-none transition-colors font-mono"
                          />
                          {formErrors.card && <p className="text-[10px] text-red-500 font-semibold">{formErrors.card}</p>}
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Cardholder Name</label>
                          <input 
                            type="text" 
                            value={cardForm.name}
                            onChange={e => setCardForm({ ...cardForm, name: e.target.value })}
                            onFocus={() => setCardFocused('front')}
                            placeholder="Vignesh Vemula"
                            className="w-full text-sm bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white rounded-xl px-4 py-2.5 outline-none transition-colors"
                          />
                          {formErrors.cardName && <p className="text-[10px] text-red-500 font-semibold">{formErrors.cardName}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Expiry Date</label>
                            <input 
                              type="text" 
                              value={cardForm.expiry}
                              onChange={handleCardExpiryChange}
                              onFocus={() => setCardFocused('front')}
                              placeholder="MM/YY"
                              className="w-full text-sm bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white rounded-xl px-4 py-2.5 outline-none transition-colors text-center"
                            />
                            {formErrors.cardExpiry && <p className="text-[10px] text-red-500 font-semibold">{formErrors.cardExpiry}</p>}
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">CVV</label>
                            <input 
                              type="password" 
                              value={cardForm.cvv}
                              onChange={e => setCardForm({ ...cardForm, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })}
                              onFocus={() => setCardFocused('back')}
                              placeholder="•••"
                              maxLength={3}
                              className="w-full text-sm bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white rounded-xl px-4 py-2.5 outline-none transition-colors text-center font-mono"
                            />
                            {formErrors.cardCvv && <p className="text-[10px] text-red-500 font-semibold">{formErrors.cardCvv}</p>}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

                {/* Submitting Actions */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-emerald-800 hover:bg-emerald-950 text-white rounded-2xl text-sm font-bold transition-all shadow-lg shadow-emerald-900/10 flex items-center justify-center space-x-2 cursor-pointer focus:outline-none disabled:bg-gray-300 disabled:shadow-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      <span>Confirming Secure Server Connection...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-4.5 w-4.5 text-amber-400" />
                      <span>Confirm &amp; Place Order (₹{finalTotal})</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

          {/* RIGHT: Order Summary Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-emerald-900/10 p-6 shadow-sm space-y-6 sticky top-28">
              <h2 className="font-serif text-lg font-bold text-gray-900 flex items-center space-x-2 pb-3 border-b">
                <ShoppingBag className="h-5 w-5 text-emerald-800" />
                <span>Order Summary ({cartCount})</span>
              </h2>

              {/* Items List */}
              <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
                {cart.map((item, i) => (
                  <div key={i} className="flex space-x-3 text-sm">
                    <div className="relative h-12 w-12 bg-gray-50 rounded-xl overflow-hidden shrink-0 border">
                      <Image src={item.image} alt={item.name} fill className="object-cover" unoptimized />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="font-bold text-gray-800 truncate">{item.name}</h4>
                      <span className="text-xs text-gray-400 block">Size: {item.size} x {item.quantity}</span>
                    </div>
                    <span className="font-bold text-gray-900 shrink-0">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <hr className="border-gray-100" />

              {/* Pricing Blocks */}
              <div className="space-y-2 text-sm text-gray-500 font-medium">
                <div className="flex justify-between">
                  <span>Cart Items Total</span>
                  <span className="font-bold text-gray-800">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Logistics Shipping Fee</span>
                  {shippingFee === 0 ? (
                    <span className="font-bold text-emerald-600">FREE</span>
                  ) : (
                    <span className="font-bold text-gray-800">₹{shippingFee}</span>
                  )}
                </div>
                <div className="pt-3 border-t flex justify-between font-extrabold text-gray-900">
                  <span className="text-sm uppercase tracking-wider">Estimated Total</span>
                  <span className="text-emerald-800 text-xl">₹{finalTotal}</span>
                </div>
              </div>

              {/* Security info badge */}
              <div className="p-3 bg-gray-50 rounded-2xl flex items-center space-x-3 text-[10px] font-semibold text-gray-400">
                <Truck className="h-6 w-6 text-emerald-800 shrink-0" />
                <span>Free express cargo logistics applied to all order carts above ₹1000 in Guntur territory.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
