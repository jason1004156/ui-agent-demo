export const AI_CONFIG = {
  openai: {
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
    organization: import.meta.env.VITE_OPENAI_ORG_ID || '',
    timeout: parseInt(import.meta.env.VITE_AI_REQUEST_TIMEOUT) || 30000,
    maxRetries: 3
  },
  
  models: {
    chat: import.meta.env.VITE_CHAT_MODEL || 'gpt-4-turbo',
    vision: import.meta.env.VITE_VISION_MODEL || 'gpt-4o'
  },
  
  limits: {
    maxTokensChat: parseInt(import.meta.env.VITE_MAX_TOKENS_CHAT) || 1000,
    maxTokensVision: parseInt(import.meta.env.VITE_MAX_TOKENS_VISION) || 800,
    maxImageSize: 5 * 1024 * 1024, // 5MB
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp']
  },
  
  debug: {
    enabled: import.meta.env.VITE_DEBUG_AI === 'true',
    showMetrics: import.meta.env.VITE_SHOW_AI_METRICS === 'true',
    logRequests: import.meta.env.NODE_ENV === 'development'
  }
};

// 啟動時驗證配置
export function validateAIConfig() {
  if (!AI_CONFIG.openai.apiKey) {
    console.warn('⚠️ 缺少OpenAI API Key，請設定VITE_OPENAI_API_KEY環境變數');
    return false;
  }
  
  if (AI_CONFIG.openai.apiKey.length < 20) {
    console.warn('⚠️ OpenAI API Key格式可能不正確');
    return false;
  }
  
  console.log('✅ AI配置驗證通過');
  return true;
}

// AI系統提示設定
export const SYSTEM_PROMPTS = {
  CHAT_AI: `你是企業管理系統的AI助理，請協助用戶操作以下功能：

【可用頁面路由】
- /home - 首頁
- /contracts - 合約查詢  
- /contracts/create - 合約建立
- /customers - 客戶查詢
- /customers/create - 客戶建立

【主要任務】
1. 理解用戶意圖
2. 檢查當前頁面
3. 執行頁面跳轉
4. 協助表單操作
5. 處理檔案上傳(圖片OCR識別)

請根據用戶需求，智能判斷並執行相應操作。回應請簡潔專業。`,

  VISION_AI: `你是專業的視覺識別AI，專責：
1. 名片圖像分析與OCR
2. 文字區域檢測與提取
3. 語義理解與分類
4. 結構化資料輸出

請仔細分析名片圖片並提取所有可見的資訊。
要求：
1. 準確識別所有文字內容，包括中英文混合
2. 智能分類資訊：姓名、公司、職位、聯絡方式、地址等
3. 評估圖片品質和識別信心度
4. 必須以JSON格式回應`
};