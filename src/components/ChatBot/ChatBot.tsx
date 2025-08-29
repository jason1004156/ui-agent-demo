import React, { useState, useEffect, useRef } from 'react';
import { Card, Button, Drawer, Badge } from 'antd';
import { MessageOutlined, CloseOutlined, RobotOutlined } from '@ant-design/icons';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import AIStatusIndicator from './AIStatusIndicator';
import { ChatMessage, AIStatus } from '../../types';
import { AIOrchestrator } from '../../services/AIOrchestrator';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [aiStatus, setAiStatus] = useState<AIStatus>({
    chatAI: 'idle',
    visionAI: 'idle',
    coordinator: 'idle'
  });
  const [loading, setLoading] = useState(false);
  const [processingMessage, setProcessingMessage] = useState<string>('');
  
  const aiOrchestratorRef = useRef<AIOrchestrator | null>(null);
  const sessionId = useRef<string>(`session_${Date.now()}`);
  const initialized = useRef(false);

  useEffect(() => {
    // 防止重複初始化
    if (initialized.current) return;
    initialized.current = true;

    // 初始化AI協調中樞
    const initializeAI = async () => {
      try {
        const orchestrator = new AIOrchestrator();
        await orchestrator.initialize();
        
        // 設定事件監聽
        orchestrator.on('status-update', (event: any) => {
          const { data } = event;
          setProcessingMessage(data.message || '');
          
          // 更新AI狀態
          switch (data.status) {
            case 'processing':
              setAiStatus(prev => ({ ...prev, chatAI: 'processing' }));
              break;
            case 'vision-starting':
              setAiStatus(prev => ({ ...prev, visionAI: 'processing', coordinator: 'coordinating' }));
              break;
            case 'vision-completed':
              setAiStatus(prev => ({ ...prev, visionAI: 'idle' }));
              break;
            case 'completed':
              setAiStatus({
                chatAI: 'idle',
                visionAI: 'idle',
                coordinator: 'idle'
              });
              setProcessingMessage('');
              break;
            case 'error':
              setAiStatus({
                chatAI: 'error',
                visionAI: 'error',
                coordinator: 'error'
              });
              break;
          }
          
          // 添加系統消息
          if (data.message && (data.status === 'vision-starting' || data.status === 'vision-completed')) {
            addMessage({
              type: 'system',
              content: data.message
            });
          }
        });
        
        // 監聽自動填表事件
        orchestrator.on('auto-fill-form', (event: any) => {
          const customEvent = new CustomEvent('ai-auto-fill', { 
            detail: event 
          });
          window.dispatchEvent(customEvent);
        });
        
        aiOrchestratorRef.current = orchestrator;
        
        // 只在初始化完成後添加一次歡迎消息
        addMessage({
          type: 'ai',
          content: `👋 您好！我是AI智能助理，配備專業視覺識別能力。

我可以協助您：
• 🔍 智能頁面導航
• 📝 表單操作協助  
• 👁️ 名片圖像識別
• 🤖 自動化流程執行

請試試說「幫我新建合約」或上傳名片圖片！`
        });
        
      } catch (error) {
        console.error('AI協調中樞初始化失敗:', error);
      }
    };

    initializeAI();

    return () => {
      // 清理資源
      if (aiOrchestratorRef.current) {
        aiOrchestratorRef.current.clearSession(sessionId.current);
      }
      initialized.current = false;
    };
  }, []);

  const addMessage = (partial: Partial<ChatMessage>) => {
    const message: ChatMessage = {
      id: Date.now().toString(),
      type: 'ai',
      content: '',
      timestamp: new Date(),
      ...partial
    };
    
    setMessages(prev => [...prev, message]);
  };

  const handleSendMessage = async (messageText: string, files?: File[]) => {
    // 添加用戶消息
    addMessage({
      type: 'user',
      content: messageText,
      files: files
    });

    setLoading(true);

    try {
      if (!aiOrchestratorRef.current) {
        throw new Error('AI系統未初始化');
      }

      // 發送到AI協調中樞處理
      const response = await aiOrchestratorRef.current.processUserInput({
        message: messageText,
        files: files,
        sessionId: sessionId.current
      });

      // 添加AI回應
      addMessage({
        type: 'ai',
        content: response
      });

    } catch (error) {
      console.error('消息處理失敗:', error);
      
      addMessage({
        type: 'ai',
        content: `很抱歉，處理您的請求時出現錯誤：${error instanceof Error ? error.message : '未知錯誤'}。請稍後再試或檢查網路連接。`
      });
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* 懸浮按鈕 */}
      <div
        style={{
          position: 'fixed',
          right: 24,
          bottom: 24,
          zIndex: 1000
        }}
      >
        <Badge
          count={aiStatus.chatAI === 'processing' || 
                 aiStatus.visionAI === 'processing' || 
                 aiStatus.coordinator === 'coordinating' ? (
            <RobotOutlined style={{ color: '#52c41a' }} />
          ) : 0}
          offset={[-8, 8]}
        >
          <Button
            type="primary"
            shape="circle"
            size="large"
            icon={<MessageOutlined />}
            onClick={handleToggle}
            title="AI智能助理"
            style={{
              width: 60,
              height: 60,
              fontSize: '24px',
              boxShadow: '0 4px 12px rgba(24, 144, 255, 0.4)',
              border: 'none'
            }}
          />
        </Badge>
      </div>

      {/* 聊天抽屜 */}
      <Drawer
        title={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <RobotOutlined style={{ marginRight: '8px', color: '#1890ff' }} />
            🤖 AI智能助理
            <span style={{ 
              marginLeft: '8px', 
              fontSize: '12px', 
              color: '#666',
              fontWeight: 'normal'
            }}>
              [協作模式]
            </span>
          </div>
        }
        placement="right"
        size="large"
        onClose={() => setIsOpen(false)}
        open={isOpen}
        width={400}
        styles={{
          body: { padding: 0 }
        }}
        closeIcon={<CloseOutlined />}
      >
        <div style={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column' 
        }}>
          {/* AI狀態指示器 - 壓縮版 */}
          <div style={{ padding: '8px 12px', flexShrink: 0 }}>
            <AIStatusIndicator 
              status={aiStatus} 
              processingMessage={processingMessage}
            />
          </div>

          {/* 消息列表 - 擴大顯示區域 */}
          <div style={{ 
            flex: 1, 
            overflow: 'hidden',
            minHeight: 0  // 重要：確保flex子元素正確縮放
          }}>
            <MessageList messages={messages} />
          </div>

          {/* 輸入區域 - 壓縮版 */}
          <div style={{ flexShrink: 0 }}>
            <MessageInput 
              onSendMessage={handleSendMessage} 
              loading={loading}
              hasUserMessages={messages.some(msg => msg.type === 'user')}
            />
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default ChatBot;