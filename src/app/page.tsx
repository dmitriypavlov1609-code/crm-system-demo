'use client';

import { useState } from 'react';
import { TabId } from '@/lib/types';
import Header from '@/components/Header';
import DealsBoard from '@/components/DealsBoard';
import ClientsTable from '@/components/ClientsTable';
import Documents from '@/components/Documents';
import Mailings from '@/components/Mailings';
import AdminPanel from '@/components/AdminPanel';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('deals');

  return (
    <div className="flex flex-col min-h-screen">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'deals' && <DealsBoard />}
        {activeTab === 'clients' && <ClientsTable />}
        {activeTab === 'documents' && <Documents />}
        {activeTab === 'mailings' && <Mailings />}
        {activeTab === 'admin' && <AdminPanel />}
      </main>
      <footer className="border-t border-white/10 py-4 text-center text-xs text-gray-600">
        CRM System Demo &middot; Самописная CRM под ключ
      </footer>
    </div>
  );
}
