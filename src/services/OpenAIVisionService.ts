import OpenAI from 'openai';
import { AI_CONFIG, SYSTEM_PROMPTS } from '../config/aiConfig';
import { VisionAIResponse } from '../types';

export class OpenAIVisionService {
  private client: OpenAI | null = null;
  private model: string;

  constructor() {
    this.model = AI_CONFIG.models.vision;
    this.initializeClient();
  }

  private initializeClient() {
    if (!AI_CONFIG.openai.apiKey) {
      console.warn('⚠️ OpenAI API Key未設定，視覺AI功能將無法使用');
      return;
    }

    try {
      this.client = new OpenAI({
        apiKey: AI_CONFIG.openai.apiKey,
        organization: AI_CONFIG.openai.organization,
        dangerouslyAllowBrowser: true // 僅用於Demo環境
      });
      
      if (AI_CONFIG.debug.logRequests) {
        console.log('✅ OpenAI Vision服務初始化成功');
      }
    } catch (error) {
      console.error('❌ OpenAI Vision服務初始化失敗:', error);
    }
  }

  async analyzeBusinessCard(imageFile: File): Promise<VisionAIResponse> {
    if (!this.client) {
      throw new Error('OpenAI服務未初始化，請檢查API配置');
    }

    try {
      // 圖片品質預檢
      const quality = await this.assessImageQuality(imageFile);
      
      if (quality === 'too-poor') {
        throw new Error('圖片品質過低，請上傳更清晰的名片圖片');
      }

      // 圖片轉換為base64
      const base64Image = await this.convertToBase64(imageFile);
      
      if (AI_CONFIG.debug.logRequests) {
        console.log('🔄 發送請求至OpenAI Vision API...');
      }

      // 發送請求到OpenAI Vision API
      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPTS.VISION_AI
          },
          {
            role: "user", 
            content: [
              {
                type: "text",
                text: "請分析這張名片並提取結構化資料，以JSON格式回應，包含以下結構：{\"name\": \"姓名\", \"company\": \"公司名稱\", \"position\": \"職位\", \"phone\": \"電話號碼\", \"email\": \"電子郵件\", \"address\": \"地址\", \"website\": \"網站\", \"confidence\": 0.95, \"imageQuality\": \"good\", \"detectedLanguages\": [\"zh-TW\"], \"processingNotes\": \"處理說明\"}"
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`,
                  detail: "high" // 高解析度分析
                }
              }
            ]
          }
        ],
        temperature: 0.1, // 低溫度確保準確性
        max_tokens: AI_CONFIG.limits.maxTokensVision
      });

      const result = this.processVisionResponse(response);
      
      if (AI_CONFIG.debug.logRequests) {
        console.log('✅ OpenAI Vision API處理完成:', {
          model: result.raw.model,
          tokens: result.raw.tokensUsed,
          confidence: result.analysis.confidence
        });
      }

      return result;
      
    } catch (error) {
      console.error('❌ OpenAI Vision API調用失敗:', error);
      
      // 區分不同類型的錯誤
      if (error instanceof Error) {
        if (error.message.includes('API key')) {
          throw new Error('OpenAI API金鑰配置錯誤');
        } else if (error.message.includes('quota')) {
          throw new Error('OpenAI API使用額度不足');
        } else if (error.message.includes('rate limit')) {
          throw new Error('OpenAI API請求頻率超限，請稍後重試');
        }
      }
      
      throw new Error(`AI視覺識別失敗: ${error instanceof Error ? error.message : '未知錯誤'}`);
    }
  }

  private processVisionResponse(apiResponse: any): VisionAIResponse {
    const content = apiResponse.choices[0].message.content;
    const usage = apiResponse.usage;
    
    try {
      // 提取JSON內容 (處理可能的markdown格式)
      const jsonMatch = content.match(/```json\n?(.*?)\n?```/s) || content.match(/\{.*\}/s);
      const jsonStr = jsonMatch ? jsonMatch[1] || jsonMatch[0] : content;
      const parsed = JSON.parse(jsonStr);
      
      return {
        extractedData: {
          name: parsed.name || '',
          company: parsed.company || '',
          position: parsed.position || '',
          phone: this.formatPhone(parsed.phone || ''),
          email: parsed.email || '',
          address: parsed.address || '',
          website: parsed.website || undefined,
          additionalInfo: parsed.additionalInfo || undefined
        },
        
        analysis: {
          confidence: parsed.confidence || 0.8,
          imageQuality: parsed.imageQuality || 'good',
          detectedLanguages: parsed.detectedLanguages || ['zh-TW'],
          cardOrientation: this.detectOrientation(parsed),
          processingNotes: parsed.processingNotes || 'AI自動處理完成'
        },
        
        raw: {
          model: apiResponse.model,
          tokensUsed: usage?.total_tokens || 0,
          responseTime: Date.now(),
          requestId: apiResponse.id
        },
        
        validation: this.validateExtractedData(parsed)
      };
      
    } catch (parseError) {
      console.error('AI回應解析失敗:', parseError);
      throw new Error('AI回應格式無效，請重新嘗試');
    }
  }

  // 圖片品質評估 (本地預處理)
  private async assessImageQuality(imageFile: File): Promise<'excellent' | 'good' | 'acceptable' | 'too-poor'> {
    return new Promise((resolve) => {
      const img = new Image();
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        
        // 簡單的品質評估
        const { width, height } = img;
        const fileSize = imageFile.size;
        
        if (width < 200 || height < 100 || fileSize < 10000) {
          resolve('too-poor');
        } else if (width > 1000 && fileSize > 500000) {
          resolve('excellent');
        } else if (width > 600 && fileSize > 200000) {
          resolve('good');
        } else {
          resolve('acceptable');
        }
      };
      
      img.onerror = () => resolve('too-poor');
      img.src = URL.createObjectURL(imageFile);
    });
  }

  // 圖片轉base64
  private async convertToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
  
  // 電話號碼格式化
  private formatPhone(phone: string): string {
    return phone.replace(/[\s\-()]/g, '');
  }
  
  // 檢測名片方向
  private detectOrientation(data: any): 'portrait' | 'landscape' | 'rotated' {
    const text = `${data.name || ''} ${data.company || ''} ${data.position || ''}`.toLowerCase();
    if (text.length > 50) return 'landscape';
    return 'portrait';
  }
  
  // 資料驗證
  private validateExtractedData(data: any) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\d\s\-()]+$/;
    
    const validation = {
      hasValidEmail: emailRegex.test(data.email || ''),
      hasValidPhone: phoneRegex.test(data.phone || ''),
      completenessScore: 0,
      suggestedCorrections: [] as string[]
    };
    
    // 計算完整度分數
    const fields = [data.name, data.company, data.position, data.phone, data.email];
    const filledFields = fields.filter(field => field && field.trim().length > 0);
    validation.completenessScore = filledFields.length / fields.length;
    
    // 建議修正
    if (!validation.hasValidEmail && data.email) {
      validation.suggestedCorrections.push('電子郵件格式可能有誤');
    }
    if (!validation.hasValidPhone && data.phone) {
      validation.suggestedCorrections.push('電話號碼格式可能有誤');
    }
    
    return validation;
  }
}