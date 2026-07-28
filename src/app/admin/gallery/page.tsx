import React from 'react';
import db from '@/lib/db/dbClient';
import AdminGalleryManager from '@/components/admin/AdminGalleryManager';

export const revalidate = 0; // Fresh list on creations/deletions

export default async function AdminGalleryPage() {
  const items = await db.gallery.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-serif text-2xl font-extrabold text-gray-900 leading-tight">
          Plant Assets Manager
        </h1>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          Gallery Photos Sourcing Database CRUD
        </p>
      </div>

      <AdminGalleryManager initialItems={items} />
    </div>
  );
}
