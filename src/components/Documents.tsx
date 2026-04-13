'use client';

import { useState } from 'react';
import { mockDocuments } from '@/lib/mock-documents';
import { DocFile } from '@/lib/types';

const typeIcons: Record<DocFile['type'], string> = {
  contract: '📄',
  invoice: '🧾',
  act: '📋',
  proposal: '📑',
  other: '📎',
};

const typeLabels: Record<DocFile['type'], string> = {
  contract: 'Договор',
  invoice: 'Счёт',
  act: 'Акт',
  proposal: 'КП',
  other: 'Документ',
};

const statusConfig: Record<DocFile['status'], { label: string; color: string }> = {
  signed: { label: 'Подписан', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
  pending: { label: 'Ожидает', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
  draft: { label: 'Черновик', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
};

export default function Documents() {
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const folder = mockDocuments.find((f) => f.id === selectedFolder);

  const filteredFolders = mockDocuments.filter(
    (f) => search === '' || f.clientName.toLowerCase().includes(search.toLowerCase())
  );

  const totalFiles = mockDocuments.reduce((sum, f) => sum + f.files.length, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Документы</h2>
          <p className="text-sm text-gray-500">{mockDocuments.length} папок, {totalFiles} файлов</p>
        </div>
        <button className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-sm font-medium transition-colors">
          + Загрузить
        </button>
      </div>

      <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Поиск по клиенту..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-sky-500/50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Folder list */}
        <div className="lg:col-span-1 space-y-2">
          {filteredFolders.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedFolder(f.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-3 ${
                selectedFolder === f.id
                  ? 'bg-sky-500/10 border-sky-500/30'
                  : 'bg-white/5 border-white/10 hover:border-white/20'
              }`}
            >
              <span className="text-2xl">📁</span>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-white font-medium truncate">{f.clientName}</div>
                <div className="text-xs text-gray-500">{f.files.length} файлов</div>
              </div>
              <svg className="w-4 h-4 text-gray-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>

        {/* File list */}
        <div className="lg:col-span-2">
          {folder ? (
            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white">📁 {folder.clientName}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{folder.files.length} документов</p>
                </div>
                <button className="px-3 py-1.5 bg-white/10 hover:bg-white/15 rounded-lg text-xs text-gray-300 transition-colors">
                  + Добавить файл
                </button>
              </div>
              <div className="divide-y divide-white/5">
                {folder.files.map((file) => {
                  const status = statusConfig[file.status];
                  return (
                    <div
                      key={file.id}
                      className="px-5 py-3 flex items-center gap-3 hover:bg-white/5 transition-colors"
                    >
                      <span className="text-lg flex-shrink-0">{typeIcons[file.type]}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-white truncate">{file.name}</div>
                        <div className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                          <span>{typeLabels[file.type]}</span>
                          <span>&middot;</span>
                          <span>{file.size}</span>
                          <span>&middot;</span>
                          <span>{file.uploadedAt}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium border flex-shrink-0 ${status.color}`}>
                        {status.label}
                      </span>
                      <button className="text-gray-500 hover:text-sky-400 transition-colors flex-shrink-0">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-xl p-12 text-center">
              <div className="text-4xl mb-3">📁</div>
              <div className="text-gray-400">Выберите папку клиента</div>
              <div className="text-xs text-gray-600 mt-1">Все документы организованы по клиентам</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
