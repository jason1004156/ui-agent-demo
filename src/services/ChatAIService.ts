import OpenAI from 'openai';
import { AI_CONFIG, SYSTEM_PROMPTS } from '../config/aiConfig';
import { Intent, SessionContext } from '../types';

export class ChatAIService {
  private client: OpenAI | null = null;
  private model: string;
  private conversationHistory: any[] = [];
  private sessionContext: SessionContext;

  constructor() {
    this.model = AI_CONFIG.models.chat;
    this.sessionContext = this.initializeSession();
    this.initializeClient();
  }

  private initializeClient() {
    if (!AI_CONFIG.openai.apiKey) {
      console.warn('⚠️ OpenAI API Key未設定，對話AI功能將無法使用');
      return;
    }

    try {
      this.client = new OpenAI({
        apiKey: AI_CONFIG.openai.apiKey,
        organization: AI_CONFIG.openai.organization,
        dangerouslyAllowBrowser: true
      });
      
      if (AI_CONFIG.debug.logRequests) {
        console.log('✅ 對話AI服務初始化成功');
      }
    } catch (error) {
      console.error('❌ 對話AI服務初始化失敗:', error);
    }
  }

  private initializeSession(): SessionContext {
    return {
      currentPage: window.location.pathname,
      lastAction: 'init',
      userPreferences: {},
      businessContext: {
        pendingForms: [],
        lastCustomer: undefined,
        lastContract: undefined
      },
      aiContext: {
        lastVisionResult: undefined,
        confidence: 0,
        processingStatus: 'idle'
      }
    };
  }

  async analyzeIntent(message: string, hasImage = false): Promise<Intent> {
    if (!this.client) {
      // Fallback本地意圖識別
      return this.fallbackIntentAnalysis(message, hasImage);
    }

    try {
      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: "system",
            content: `你是意圖識別專家，分析用戶訊息並識別意圖類型。

可能的意圖類型：
- CREATE_CONTRACT: 用戶想建立合約
- CREATE_CUSTOMER: 用戶想建立客戶
- NAVIGATE: 用戶想跳轉頁面
- PROCESS_BUSINESS_CARD: 用戶上傳名片要處理
- QUERY: 用戶想查詢資訊
- UNKNOWN: 無法識別

請回應JSON格式：{"type": "意圖類型", "confidence": 0.9, "parameters": {}, "context": {}}`
          },
          {
            role: "user",
            content: `用戶訊息: "${message}"${hasImage ? ' (含圖片)' : ''}\n當前頁面: ${this.sessionContext.currentPage}`
          }
        ],
        temperature: 0.1,
        max_tokens: 200
      });

      const content = response.choices[0].message.content;
      return this.parseIntentResponse(content || '');
      
    } catch (error) {
      console.warn('意圖識別API調用失敗，使用本地識別:', error);
      return this.fallbackIntentAnalysis(message, hasImage);
    }
  }

  private fallbackIntentAnalysis(message: string, hasImage: boolean): Intent {
    const msg = message.toLowerCase();
    
    if (hasImage && (msg.includes('名片') || msg.includes('識別') || msg.includes('客戶'))) {
      return {
        type: 'PROCESS_BUSINESS_CARD',
        confidence: 0.8,
        parameters: { hasImage: true },
        context: { requiresVisionAI: true }
      };
    }
    
    if (msg.includes('合約') && (msg.includes('建立') || msg.includes('新增') || msg.includes('創建'))) {
      return {
        type: 'CREATE_CONTRACT',
        confidence: 0.9,
        parameters: {},
        context: { targetPage: '/contracts/create' }
      };
    }
    
    if (msg.includes('客戶') && (msg.includes('建立') || msg.includes('新增') || msg.includes('創建'))) {
      return {
        type: 'CREATE_CUSTOMER',
        confidence: 0.9,
        parameters: {},
        context: { targetPage: '/customers/create' }
      };
    }
    
    return {
      type: 'UNKNOWN',
      confidence: 0.5,
      parameters: {},
      context: {}
    };
  }

  private parseIntentResponse(content: string): Intent {
    try {
      const jsonMatch = content.match(/\{.*\}/s);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          type: parsed.type || 'UNKNOWN',
          confidence: parsed.confidence || 0.5,
          parameters: parsed.parameters || {},
          context: parsed.context || {}
        };
      }
    } catch (error) {
      console.warn('意圖解析失敗:', error);
    }
    
    return {
      type: 'UNKNOWN',
      confidence: 0.3,
      parameters: {},
      context: {}
    };
  }

  async generateResponse(params: {
    intent: Intent;
    visionResult?: any;
    actionResult?: any;
    currentPage?: string;
  }): Promise<string> {
    if (!this.client) {
      return this.fallbackResponse(params.intent);
    }

    try {
      const contextInfo = this.buildContextInfo(params);
      
      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: "system", 
            content: SYSTEM_PROMPTS.CHAT_AI
          },
          ...this.conversationHistory.slice(-4), // 保留最近4輪對話
          {
            role: "user",
            content: `生成回應給用戶：\n意圖: ${params.intent.type}\n上下文: ${contextInfo}`
          }
        ],
        temperature: 0.7,
        max_tokens: AI_CONFIG.limits.maxTokensChat
      });

      const aiResponse = response.choices[0].message.content || this.fallbackResponse(params.intent);
      
      // 記錄對話歷史
      this.conversationHistory.push(
        { role: "user", content: `意圖: ${params.intent.type}` },
        { role: "assistant", content: aiResponse }
      );

      return aiResponse;
      
    } catch (error) {
      console.warn('對話生成API調用失敗，使用預設回應:', error);
      return this.fallbackResponse(params.intent);
    }
  }

  private buildContextInfo(params: any): string {
    let context = `當前頁面: ${params.currentPage || this.sessionContext.currentPage}`;
    
    if (params.visionResult) {
      context += `\nAI視覺識別結果: 信心度${Math.round(params.visionResult.analysis.confidence * 100)}%`;
    }
    
    if (params.actionResult) {
      const { actions, executed, currentPath } = params.actionResult;
      
      if (executed && actions.length > 0) {
        const action = actions[0];
        if (action.type === 'NAVIGATE') {
          context += `\n執行導航操作: ${currentPath} -> ${action.target}`;
        } else if (action.type === 'ALREADY_ON_PAGE') {
          context += `\n用戶已在目標頁面: ${action.target}`;
        }
      }
    }
    
    return context;
  }

  private fallbackResponse(intent: Intent): string {
    switch (intent.type) {
      case 'CREATE_CONTRACT':
        if (this.sessionContext.currentPage === '/contracts/create') {
          return "您已在合約建立頁面，請填寫表單資訊。";
        } else {
          return "好的！正在為您跳轉到合約建立頁面...";
        }
          
      case 'CREATE_CUSTOMER':
        if (this.sessionContext.currentPage === '/customers/create') {
          return "您已在客戶建立頁面，請填寫表單資訊。";
        } else {
          return "好的！正在為您跳轉到客戶建立頁面...";
        }
          
      case 'PROCESS_BUSINESS_CARD':
        return "🤖 AI正在智能識別名片內容，請稍候...";
        
      case 'NAVIGATE':
        return "正在為您執行頁面跳轉...";
        
      default:
        return "抱歉，我還不太理解您的需求。您可以嘗試說「建立合約」或「建立客戶」，也可以上傳名片圖片讓我幫您識別。";
    }
  }

  updateSessionContext(updates: Partial<SessionContext>) {
    this.sessionContext = { ...this.sessionContext, ...updates };
  }

  getSessionContext(): SessionContext {
    return { ...this.sessionContext };
  }

  clearHistory() {
    this.conversationHistory = [];
  }
}