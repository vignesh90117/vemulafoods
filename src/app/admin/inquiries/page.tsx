import React from 'react';
import db from '@/lib/db/dbClient';
import AdminInquiriesManager from '@/components/admin/AdminInquiriesManager';

export const revalidate = 0; // Fresh list on status updates

export default async function AdminInquiriesPage() {
  const dealers = await db.dealerRequest.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const distributors = await db.distributorRequest.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const contacts = await db.contactMessage.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const subscribers = await db.subscriber.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-serif text-2xl font-extrabold text-gray-900 leading-tight">
          Partner &amp; Contact Registry
        </h1>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          Dealership Applications, Customer Messages, &amp; Newsletter Logs
        </p>
      </div>

      <AdminInquiriesManager
        dealers={dealers}
        distributors={distributors}
        contacts={contacts}
        subscribers={subscribers}
      />
    </div>
  );
}
