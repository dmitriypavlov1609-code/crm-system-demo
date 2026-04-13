import { DocFolder } from './types';

export const mockDocuments: DocFolder[] = [
  {
    id: 'folder-1',
    clientId: 'client-1',
    clientName: 'ТехноПлюс',
    files: [
      { id: 'f1', name: 'КП_серверы_ТехноПлюс_v2.pdf', type: 'proposal', size: '245 КБ', uploadedAt: '2026-04-13', status: 'pending' },
      { id: 'f2', name: 'Договор_поставки_2026-041.pdf', type: 'contract', size: '1.2 МБ', uploadedAt: '2026-04-10', status: 'draft' },
      { id: 'f3', name: 'Спецификация_оборудования.xlsx', type: 'other', size: '89 КБ', uploadedAt: '2026-04-09', status: 'signed' },
    ],
  },
  {
    id: 'folder-2',
    clientId: 'client-2',
    clientName: 'ЦифраПро',
    files: [
      { id: 'f4', name: 'Заявка_на_аудит.pdf', type: 'other', size: '120 КБ', uploadedAt: '2026-04-13', status: 'signed' },
      { id: 'f5', name: 'NDA_ЦифраПро.pdf', type: 'contract', size: '340 КБ', uploadedAt: '2026-04-13', status: 'pending' },
    ],
  },
  {
    id: 'folder-3',
    clientId: 'client-3',
    clientName: 'Aurora Design',
    files: [
      { id: 'f6', name: 'Договор_2025-089_подписан.pdf', type: 'contract', size: '980 КБ', uploadedAt: '2025-11-25', status: 'signed' },
      { id: 'f7', name: 'Акт_выполненных_работ_01.pdf', type: 'act', size: '210 КБ', uploadedAt: '2026-01-15', status: 'signed' },
      { id: 'f8', name: 'Счёт_2026-012.pdf', type: 'invoice', size: '95 КБ', uploadedAt: '2026-04-05', status: 'pending' },
      { id: 'f9', name: 'КП_резервное_копирование.pdf', type: 'proposal', size: '310 КБ', uploadedAt: '2026-04-08', status: 'pending' },
      { id: 'f10', name: 'КП_сетевое_оборудование.pdf', type: 'proposal', size: '275 КБ', uploadedAt: '2026-04-05', status: 'pending' },
    ],
  },
  {
    id: 'folder-4',
    clientId: 'client-4',
    clientName: 'СтройИнвест',
    files: [
      { id: 'f11', name: 'КП_рабочие_станции_25шт.pdf', type: 'proposal', size: '420 КБ', uploadedAt: '2026-03-15', status: 'pending' },
      { id: 'f12', name: 'Презентация_решения.pptx', type: 'other', size: '5.6 МБ', uploadedAt: '2026-03-12', status: 'signed' },
    ],
  },
  {
    id: 'folder-5',
    clientId: 'client-5',
    clientName: 'МегаСтрой',
    files: [
      { id: 'f13', name: 'Договор_2025-067_подписан.pdf', type: 'contract', size: '1.1 МБ', uploadedAt: '2025-09-10', status: 'signed' },
      { id: 'f14', name: 'Акт_выполненных_работ_03.pdf', type: 'act', size: '185 КБ', uploadedAt: '2026-03-01', status: 'signed' },
      { id: 'f15', name: 'Счёт_2026-028.pdf', type: 'invoice', size: '88 КБ', uploadedAt: '2026-04-01', status: 'signed' },
      { id: 'f16', name: 'Накладная_заказ_4521.pdf', type: 'other', size: '156 КБ', uploadedAt: '2026-04-08', status: 'pending' },
    ],
  },
  {
    id: 'folder-6',
    clientId: 'client-6',
    clientName: 'ФинТрейд',
    files: [
      { id: 'f17', name: 'Договор_2026-015_подписан.pdf', type: 'contract', size: '1.4 МБ', uploadedAt: '2026-04-08', status: 'signed' },
      { id: 'f18', name: 'Счёт_2026-033.pdf', type: 'invoice', size: '92 КБ', uploadedAt: '2026-04-08', status: 'signed' },
      { id: 'f19', name: 'Акт_сверки_Q1_2026.pdf', type: 'act', size: '245 КБ', uploadedAt: '2026-04-05', status: 'signed' },
      { id: 'f20', name: 'Спецификация_серверная.pdf', type: 'other', size: '780 КБ', uploadedAt: '2026-03-20', status: 'signed' },
    ],
  },
  {
    id: 'folder-7',
    clientId: 'client-7',
    clientName: 'ЛогиСервис',
    files: [
      { id: 'f21', name: 'Договор_MS365_подписан.pdf', type: 'contract', size: '650 КБ', uploadedAt: '2026-04-10', status: 'signed' },
      { id: 'f22', name: 'Счёт_2026-035.pdf', type: 'invoice', size: '78 КБ', uploadedAt: '2026-04-10', status: 'signed' },
    ],
  },
];
