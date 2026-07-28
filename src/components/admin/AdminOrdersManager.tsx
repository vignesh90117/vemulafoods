'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  ShoppingBag, 
  MapPin, 
  Phone, 
  Mail, 
  Check, 
  X, 
  Clock, 
  Truck, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  DollarSign,
  Printer
} from 'lucide-react';
import Toast from '@/components/ui/Toast';
import { formatDate } from '@/lib/utils';
import { Modal } from '@/components/ui/Modal';
import { useRouter } from 'next/navigation';

interface OrderItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  size: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  itemsJson: string;
  totalAmount: number;
  createdAt: string;
}

interface AdminOrdersManagerProps {
  initialOrders: Order[];
}

export const AdminOrdersManager: React.FC<AdminOrdersManagerProps> = ({ initialOrders }) => {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  
  // Filtering states
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [paymentFilter, setPaymentFilter] = useState<string>('ALL');

  // Loading/Feedback states
  const [actionLoading, setActionLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  // Sync state with incoming real-time prop refreshes
  useEffect(() => {
    setOrders(initialOrders);
  }, [initialOrders]);

  const handleUpdateStatus = async (id: string, updates: { orderStatus?: string; paymentStatus?: string }) => {
    setActionLoading(true);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (res.ok) {
        const updated = await res.json();
        setOrders(orders.map(o => o.id === id ? updated : o));
        if (selectedOrder && selectedOrder.id === id) {
          setSelectedOrder(updated);
        }
        setToastMsg('Order registry updated successfully!');
        setToastType('success');
      } else {
        setToastMsg('Failed to update order details.');
        setToastType('error');
      }
    } catch (err) {
      setToastMsg('Network connection error.');
      setToastType('error');
    } finally {
      setActionLoading(false);
    }
  };

  const getOrderStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING': return <Clock className="h-4 w-4 text-amber-500" />;
      case 'PROCESSING': return <ShoppingBag className="h-4 w-4 text-blue-500" />;
      case 'SHIPPED': return <Truck className="h-4 w-4 text-indigo-500" />;
      case 'DELIVERED': return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
      default: return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getOrderStatusClass = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-amber-50 text-amber-800 border-amber-200/50';
      case 'PROCESSING': return 'bg-blue-50 text-blue-800 border-blue-200/50';
      case 'SHIPPED': return 'bg-indigo-50 text-indigo-800 border-indigo-200/50';
      case 'DELIVERED': return 'bg-emerald-50 text-emerald-800 border-emerald-200/50';
      default: return 'bg-gray-50 text-gray-800 border-gray-200';
    }
  };

  // Filter orders
  const filteredOrders = orders.filter(o => {
    const matchesStatus = statusFilter === 'ALL' || o.orderStatus === statusFilter;
    const matchesPayment = paymentFilter === 'ALL' || o.paymentStatus === paymentFilter;
    return matchesStatus && matchesPayment;
  });

  return (
    <div className="space-y-6">
      
      {/* Toast Alert Feedback */}
      {toastMsg && <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />}

      {/* Filter Toolbar */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Shipping Status</span>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="text-xs bg-gray-50 border rounded-xl px-3 py-2 outline-none font-semibold text-gray-700 cursor-pointer"
            >
              <option value="ALL">All Shipping Statuses</option>
              <option value="PENDING">Pending Approval</option>
              <option value="PROCESSING">Processing</option>
              <option value="SHIPPED">Shipped</option>
              <option value="DELIVERED">Delivered</option>
            </select>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Payment Status</span>
            <select
              value={paymentFilter}
              onChange={e => setPaymentFilter(e.target.value)}
              className="text-xs bg-gray-50 border rounded-xl px-3 py-2 outline-none font-semibold text-gray-700 cursor-pointer"
            >
              <option value="ALL">All Payment Statuses</option>
              <option value="PENDING">Pending Verification</option>
              <option value="COMPLETED">Completed</option>
              <option value="FAILED">Failed</option>
            </select>
          </div>
        </div>

        <div className="text-right shrink-0">
          <span className="text-xs text-gray-400 font-bold block">Registry Count</span>
          <p className="text-base font-extrabold text-emerald-950 mt-0.5">{filteredOrders.length} orders listed</p>
        </div>
      </div>

      {/* Orders Grid/Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-16 text-center space-y-3">
            <div className="p-4 bg-gray-50 text-gray-400 rounded-full inline-block">
              <ShoppingBag className="h-10 w-10" />
            </div>
            <p className="text-sm font-semibold text-gray-500">No customer orders matching the active filters were found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-sans text-sm">
              <thead>
                <tr className="bg-gray-50/50 text-gray-400 font-bold uppercase tracking-wider text-[10px] border-b">
                  <th className="p-4 pl-6">Order ID / Date</th>
                  <th className="p-4">Customer Details</th>
                  <th className="p-4">Location</th>
                  <th className="p-4 text-right">Grand Total</th>
                  <th className="p-4 text-center">Payment</th>
                  <th className="p-4 text-center">Shipping Status</th>
                  <th className="p-4 pr-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredOrders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="p-4 pl-6 space-y-1">
                      <span className="font-extrabold text-emerald-950 block">#{order.id.slice(-6).toUpperCase()}</span>
                      <span className="text-[10px] text-gray-400 font-bold block">{formatDate(order.createdAt)}</span>
                    </td>
                    <td className="p-4 space-y-1 max-w-[200px] truncate">
                      <span className="font-bold text-gray-800 block">{order.customerName}</span>
                      <span className="text-[11px] text-gray-500 font-medium flex items-center space-x-1">
                        <Phone className="h-3 w-3 text-amber-500" />
                        <span>{order.customerPhone}</span>
                      </span>
                    </td>
                    <td className="p-4 text-gray-600 font-medium max-w-[150px] truncate">
                      {order.city}, {order.state}
                    </td>
                    <td className="p-4 text-right font-extrabold text-emerald-800">
                      ₹{order.totalAmount}
                    </td>
                    <td className="p-4 text-center space-y-1">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold ${
                        order.paymentStatus === 'COMPLETED'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-100'
                          : 'bg-amber-50 text-amber-800 border-amber-100'
                      }`}>
                        {order.paymentStatus}
                      </span>
                      <span className="text-[9px] text-gray-400 font-bold block">Method: {order.paymentMethod}</span>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full border text-[10px] font-extrabold ${getOrderStatusClass(order.orderStatus)}`}>
                        {getOrderStatusIcon(order.orderStatus)}
                        <span>{order.orderStatus}</span>
                      </span>
                    </td>
                    <td className="p-4 pr-6">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-1.5 rounded-lg border hover:border-amber-500 hover:text-amber-500 text-gray-400 transition-colors cursor-pointer"
                          title="View order details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* DETAIL MODAL */}
      <Modal isOpen={!!selectedOrder} onClose={() => setSelectedOrder(null)} size="lg">
        {selectedOrder && (
          <div className="space-y-6">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-800">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-gray-900">Order Detail Summary</h3>
                  <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">ID Ref: #{selectedOrder.id.toUpperCase()}</p>
                </div>
              </div>
              
              <button 
                onClick={() => window.print()}
                className="p-2 rounded-xl border border-gray-150 hover:bg-gray-50 text-gray-600 flex items-center space-x-1.5 text-xs font-bold transition-all cursor-pointer"
              >
                <Printer className="h-4 w-4 text-amber-500" />
                <span>Print Invoice</span>
              </button>
            </div>

            {/* Address & Payment Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50/50 p-5 rounded-2xl border">
              <div className="space-y-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <span className="text-[10px] font-extrabold text-emerald-800">Delivery Information</span>
                <p className="text-sm font-bold text-gray-800 normal-case tracking-normal mt-1 leading-relaxed">
                  <strong>{selectedOrder.customerName}</strong><br />
                  {selectedOrder.address},<br />
                  {selectedOrder.city}, {selectedOrder.state} - {selectedOrder.zipCode}
                </p>
                <div className="space-y-1 pt-1 text-[11px] text-gray-600 font-medium normal-case tracking-normal">
                  <p className="flex items-center space-x-1.5"><Phone className="h-3.5 w-3.5 text-amber-500 shrink-0" /><span>{selectedOrder.customerPhone}</span></p>
                  <p className="flex items-center space-x-1.5"><Mail className="h-3.5 w-3.5 text-amber-500 shrink-0" /><span>{selectedOrder.customerEmail}</span></p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Modify Shipping Status</span>
                  <div className="flex gap-2">
                    {['PROCESSING', 'SHIPPED', 'DELIVERED'].map(status => (
                      <button
                        key={status}
                        onClick={() => handleUpdateStatus(selectedOrder.id, { orderStatus: status })}
                        disabled={actionLoading || selectedOrder.orderStatus === status}
                        className={`px-3 py-1.5 rounded-xl border text-[10px] font-extrabold transition-all cursor-pointer ${
                          selectedOrder.orderStatus === status
                            ? 'bg-emerald-800 border-emerald-800 text-white shadow-sm'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-emerald-800'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Verify Payment Status</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdateStatus(selectedOrder.id, { paymentStatus: 'COMPLETED' })}
                      disabled={actionLoading || selectedOrder.paymentStatus === 'COMPLETED'}
                      className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl border text-[10px] font-extrabold transition-all cursor-pointer ${
                        selectedOrder.paymentStatus === 'COMPLETED'
                          ? 'bg-emerald-50 border-emerald-800 text-emerald-800'
                          : 'bg-white border-gray-200 text-gray-600 hover:border-emerald-800'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Approved / Paid</span>
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(selectedOrder.id, { paymentStatus: 'FAILED' })}
                      disabled={actionLoading || selectedOrder.paymentStatus === 'FAILED'}
                      className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl border text-[10px] font-extrabold transition-all cursor-pointer ${
                        selectedOrder.paymentStatus === 'FAILED'
                          ? 'bg-red-50 border-red-200 text-red-800'
                          : 'bg-white border-gray-200 text-gray-600 hover:border-red-500'
                      }`}
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Failed / Decline</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Items Table list */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b pb-1.5">Order Items</h4>
              <div className="divide-y max-h-48 overflow-y-auto pr-2">
                {JSON.parse(selectedOrder.itemsJson).map((item: OrderItem, i: number) => (
                  <div key={i} className="flex justify-between items-center py-2.5 text-sm">
                    <div className="flex items-center space-x-3">
                      <div className="relative h-10 w-10 bg-gray-50 rounded-lg overflow-hidden shrink-0 border">
                        <Image src={item.image} alt={item.name} fill className="object-cover" unoptimized />
                      </div>
                      <div>
                        <h5 className="font-bold text-gray-800">{item.name}</h5>
                        <span className="text-xs text-gray-400">Packaging Size: {item.size} x {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-bold text-gray-900">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Summary Info */}
            <div className="pt-4 border-t flex justify-between items-center font-extrabold text-gray-900">
              <span className="text-xs text-gray-400 uppercase tracking-wider">Order Total (including tax/delivery)</span>
              <span className="text-emerald-800 text-2xl">₹{selectedOrder.totalAmount}</span>
            </div>

          </div>
        )}
      </Modal>

    </div>
  );
};
export default AdminOrdersManager;
