// 簡單的事件發射器實現
class EventEmitter {
  private events: { [key: string]: Function[] } = {};

  on(event: string, listener: Function) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
  }

  emit(event: string, ...args: any[]) {
    if (this.events[event]) {
      this.events[event].forEach(listener => listener(...args));
    }
  }

  off(event: string, listener: Function) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter(l => l !== listener);
    }
  }
}
import { ChatAIService } from './ChatAIService';
import { OpenAIVisionService } from './OpenAIVisionService';
import { ChatMessage, AIStatus, Intent, VisionAIResponse, AIEvent } from '../types';

export interface AIProcessingInput {
  message: string;
  files?: File[];
  sessionId: string;
}

export class AIOrchestrator extends EventEmitter {
  private chatAI: ChatAIService;
  private visionAI: OpenAIVisionService;
  private sessions: Map<string, any> = new Map();
  private activeProcesses: Set<string> = new Set();
  private systemController: any = null;
  
  constructor() {
    super();
    this.chatAI = new ChatAIService();
    this.visionAI = new OpenAIVisionService();
    
    // 設定事件監聽
    this.setupEventListeners();
  }

  private setupEventListeners() {
    // 可以添加其他服務的事件監聽
    this.on('error', (error) => {
      console.error('AI協調中樞錯誤:', error);
    });
  }

  async initialize(): Promise<void> {
    try {
      console.log('🤖 正在初始化AI協調中樞...');
      
      // 可以在此處添加初始化邏輯，如預熱API連接
      console.log('✅ AI協調中樞初始化完成');
      
    } catch (error) {
      console.error('❌ AI協調中樞初始化失敗:', error);
      throw error;
    }
  }

  async processUserInput(input: AIProcessingInput): Promise<string> {
    const { message, files, sessionId } = input;
    
    try {
      // 1. 基礎意圖分析
      const intent = await this.chatAI.analyzeIntent(message, Boolean(files?.length));
      
      // 2. 決策路由
      if (files?.length > 0 && this.isImageFile(files[0])) {
        return await this.handleImageInput(message, files[0], sessionId, intent);
      } else {
        return await this.handleTextInput(message, sessionId, intent);
      }
      
    } catch (error) {
      console.error('用戶輸入處理失敗:', error);
      this.emitStatusUpdate(sessionId, 'error', `處理失敗: ${error instanceof Error ? error.message : '未知錯誤'}`);
      return '抱歉，處理您的請求時出現錯誤，請稍後再試。';
    }
  }

  private async handleTextInput(message: string, sessionId: string, intent: Intent): Promise<string> {
    try {
      this.emitStatusUpdate(sessionId, 'processing', '🤖 對話AI正在處理...');
      
      // 根據意圖執行相應操作
      const actionResult = await this.executeActions(intent);
      
      // 生成AI回應
      const response = await this.chatAI.generateResponse({
        intent,
        actionResult,
        currentPage: window.location.pathname
      });

      this.emitStatusUpdate(sessionId, 'completed', '✅ 處理完成');
      return response;
      
    } catch (error) {
      console.error('文字輸入處理失敗:', error);
      throw error;
    }
  }

  private async handleImageInput(
    message: string, 
    imageFile: File, 
    sessionId: string, 
    intent: Intent
  ): Promise<string> {
    const processId = `process_${Date.now()}`;
    this.activeProcesses.add(processId);
    
    try {
      // 通知用戶開始處理
      this.emitStatusUpdate(sessionId, 'vision-starting', '🤖 啟動視覺AI進行圖像識別...');
      
      // 視覺AI處理
      const visionResult = await this.visionAI.analyzeBusinessCard(imageFile);
      
      this.emitStatusUpdate(sessionId, 'vision-completed', `✅ 視覺AI識別完成！(信心度: ${Math.round(visionResult.analysis.confidence * 100)}%)`);
      
      // 更新對話AI上下文
      this.chatAI.updateSessionContext({
        currentPage: window.location.pathname,
        lastAction: 'vision_processing',
        aiContext: {
          lastVisionResult: visionResult,
          confidence: visionResult.analysis.confidence,
          processingStatus: 'completed'
        }
      });
      
      // 根據識別結果執行後續操作
      if (intent.type === 'PROCESS_BUSINESS_CARD' || message.includes('客戶')) {
        await this.executeBusinessCardActions(visionResult);
      }
      
      // 生成最終回應
      const response = await this.chatAI.generateResponse({
        intent,
        visionResult,
        currentPage: window.location.pathname
      });
      
      this.emitStatusUpdate(sessionId, 'completed', '🎉 AI協作處理完成！');
      return response;
      
    } catch (error) {
      console.error('圖像輸入處理失敗:', error);
      this.emitStatusUpdate(sessionId, 'error', `識別失敗: ${error instanceof Error ? error.message : '未知錯誤'}`);
      return `很抱歉，圖像識別失敗：${error instanceof Error ? error.message : '未知錯誤'}。請檢查圖片清晰度或稍後重試。`;
      
    } finally {
      this.activeProcesses.delete(processId);
    }
  }

  private async executeActions(intent: Intent): Promise<any> {
    const actions: any[] = [];
    const currentPath = window.location.pathname;
    
    switch (intent.type) {
      case 'CREATE_CONTRACT':
        if (currentPath !== '/contracts/create') {
          actions.push({ type: 'NAVIGATE', target: '/contracts/create' });
          this.navigateToPage('/contracts/create');
        } else {
          actions.push({ type: 'ALREADY_ON_PAGE', target: '/contracts/create' });
        }
        break;
        
      case 'CREATE_CUSTOMER':
        if (currentPath !== '/customers/create') {
          actions.push({ type: 'NAVIGATE', target: '/customers/create' });
          this.navigateToPage('/customers/create');
        } else {
          actions.push({ type: 'ALREADY_ON_PAGE', target: '/customers/create' });
        }
        break;
        
      case 'NAVIGATE':
        const targetPage = intent.context.targetPage || intent.parameters.page;
        if (targetPage && currentPath !== targetPage) {
          actions.push({ type: 'NAVIGATE', target: targetPage });
          this.navigateToPage(targetPage);
        }
        break;
    }
    
    return { actions, executed: actions.length > 0, currentPath };
  }

  private async executeBusinessCardActions(visionResult: VisionAIResponse): Promise<void> {
    try {
      // 跳轉到客戶建立頁面
      if (window.location.pathname !== '/customers/create') {
        this.navigateToPage('/customers/create');
        
        // 等待頁面載入
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
      // 發送自動填表事件
      const fillFormEvent = new CustomEvent('ai-form-fill', {
        detail: {
          formType: 'customer',
          data: visionResult.extractedData
        }
      });
      window.dispatchEvent(fillFormEvent);
      
    } catch (error) {
      console.error('名片處理後續操作失敗:', error);
    }
  }

  private navigateToPage(path: string): void {
    // 發送導航事件給React組件處理
    const navigationEvent = new CustomEvent('ai-navigation', {
      detail: { targetPath: path }
    });
    window.dispatchEvent(navigationEvent);
    
    // 更新AI上下文
    this.chatAI.updateSessionContext({
      currentPage: path,
      lastAction: `navigate_to_${path.replace(/\//g, '_')}`
    });
  }

  private isImageFile(file: File): boolean {
    const supportedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    return supportedTypes.includes(file.type);
  }

  private emitStatusUpdate(sessionId: string, status: string, message: string): void {
    const event: AIEvent = {
      type: 'status-update',
      sessionId,
      data: { status, message },
      timestamp: new Date()
    };
    
    this.emit('status-update', event);
  }

  // 設定系統控制器（用於頁面操作）
  setSystemController(controller: any): void {
    this.systemController = controller;
  }

  // 獲取當前AI狀態
  getAIStatus(): AIStatus {
    return {
      chatAI: this.activeProcesses.size > 0 ? 'processing' : 'idle',
      visionAI: this.activeProcesses.size > 0 ? 'processing' : 'idle',
      coordinator: this.activeProcesses.size > 0 ? 'coordinating' : 'idle'
    };
  }

  // 清理會話
  clearSession(sessionId: string): void {
    this.sessions.delete(sessionId);
    this.chatAI.clearHistory();
  }

  // 獲取處理中的任務數量
  getActiveProcessCount(): number {
    return this.activeProcesses.size;
  }
}