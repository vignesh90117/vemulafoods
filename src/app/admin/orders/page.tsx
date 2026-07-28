import React from 'react';
import db from '@/lib/db/dbClient';
import AdminOrdersManager from '@/components/admin/AdminOrdersManager';

export const revalidate = 0; // Fresh orders list

export default async function AdminOrdersPage() {
  const orders = await db.order.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-serif text-2xl font-extrabold text-gray-900 leading-tight">
          Customer Orders Registry
        </h1>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          Track customer purchases, billing details, payments, and delivery statuses
        </p>
      </div>

      <AdminOrdersManager initialOrders={orders} />
    </div>
  );
}
