export type DealStage = 'new' | 'contact' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';

export interface Deal {
  id: string;
  title: string;
  clientId: string;
  clientName: string;
  amount: number;
  stage: DealStage;
  manager: string;
  createdAt: string;
  updatedAt: string;
  nextAction: string;
  probability: number;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  source: string;
  createdAt: string;
  dealsCount: number;
  totalRevenue: number;
  lastContact: string;
  tags: string[];
  status: 'active' | 'inactive' | 'vip';
}

export interface DocFolder {
  id: string;
  clientId: string;
  clientName: string;
  files: DocFile[];
}

export interface DocFile {
  id: string;
  name: string;
  type: 'contract' | 'invoice' | 'act' | 'proposal' | 'other';
  size: string;
  uploadedAt: string;
  status: 'signed' | 'pending' | 'draft';
}

export interface MailingCampaign {
  id: string;
  name: string;
  type: 'auto_reply' | 'review_request' | 'follow_up' | 'promo';
  status: 'active' | 'paused' | 'draft';
  trigger: string;
  template: string;
  sentCount: number;
  openRate: number;
  replyRate: number;
  lastSent: string;
}

export interface AutoReply {
  id: string;
  name: string;
  trigger: string;
  message: string;
  enabled: boolean;
  channel: 'email' | 'whatsapp' | 'sms';
}

export type TabId = 'deals' | 'clients' | 'documents' | 'mailings' | 'admin';
