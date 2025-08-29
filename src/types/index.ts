// AI協作相關類型
export interface VisionAIResponse {
  // 核心識別結果
  extractedData: {
    name: string;
    company: string;
    position: string;
    phone: string;
    email: string;
    address: string;
    website?: string;
    additionalInfo?: string;
  };
  
  // AI分析結果
  analysis: {
    confidence: number;
    imageQuality: 'excellent' | 'good' | 'fair' | 'poor';
    detectedLanguages: string[];
    cardOrientation: 'portrait' | 'landscape' | 'rotated';
    processingNotes: string;
  };
  
  // 原始AI回應資訊
  raw: {
    model: string;
    tokensUsed: number;
    responseTime: number;
    requestId: string;
  };
  
  // 結構化驗證
  validation: {
    hasValidEmail: boolean;
    hasValidPhone: boolean;
    completenessScore: number;
    suggestedCorrections: string[];
  };
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
  files?: File[];
}

export interface AIStatus {
  chatAI: 'idle' | 'processing' | 'error';
  visionAI: 'idle' | 'processing' | 'error';
  coordinator: 'idle' | 'coordinating' | 'error';
}

// 業務數據類型
export interface Contract {
  id: string;
  contractNumber: string;
  customerName: string;
  title: string;
  content: string;
  startDate: string;
  endDate: string;
  amount: number;
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  customerNumber: string;
  name: string;
  company: string;
  position: string;
  phone: string;
  email: string;
  address: string;
  website?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: 'high' | 'medium' | 'low';
  publishDate: string;
  author: string;
}

// AI意圖識別
export interface Intent {
  type: 'CREATE_CONTRACT' | 'CREATE_CUSTOMER' | 'NAVIGATE' | 'PROCESS_BUSINESS_CARD' | 'QUERY' | 'UNKNOWN';
  confidence: number;
  parameters: Record<string, any>;
  context: Record<string, any>;
}

// AI協調中樞事件
export interface AIEvent {
  type: 'status-update' | 'navigation' | 'form-fill' | 'error';
  sessionId: string;
  data: any;
  timestamp: Date;
}

export interface SessionContext {
  currentPage: string;
  lastAction: string;
  userPreferences: Record<string, any>;
  businessContext: {
    pendingForms: any[];
    lastCustomer?: Customer;
    lastContract?: Contract;
  };
  aiContext: {
    lastVisionResult?: VisionAIResponse;
    confidence: number;
    processingStatus: string;
  };
}