import React, { useState, useRef } from 'react';
import { Input, Button, Space, Upload, message } from 'antd';
import { 
  SendOutlined, 
  PaperClipOutlined, 
  PictureOutlined, 
  LoadingOutlined 
} from '@ant-design/icons';

interface MessageInputProps {
  onSendMessage: (message: string, files?: File[]) => void;
  loading?: boolean;
  hasUserMessages?: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, loading, hasUserMessages = false }) => {
  const [inputValue, setInputValue] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (!inputValue.trim() && attachedFiles.length === 0) {
      message.warning('請輸入訊息或上傳檔案');
      return;
    }

    onSendMessage(inputValue, attachedFiles);
    setInputValue('');
    setAttachedFiles([]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handlePaste = async (e: React.ClipboardEvent) => {
    const items = Array.from(e.clipboardData.items);
    const imageItems = items.filter(item => item.type.startsWith('image/'));
    
    if (imageItems.length > 0) {
      e.preventDefault();
      
      const imageFiles: File[] = [];
      
      for (const item of imageItems) {
        const file = item.getAsFile();
        if (file) {
          imageFiles.push(file);
        }
      }
      
      const validFiles = imageFiles.filter(file => {
        if (file.size > 5 * 1024 * 1024) {
          message.error(`圖片 ${file.name} 超過5MB大小限制`);
          return false;
        }
        return true;
      });
      
      if (validFiles.length > 0) {
        setAttachedFiles(prev => [...prev, ...validFiles]);
        message.success(`📷 已貼上 ${validFiles.length} 張圖片`);
      }
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const files = Array.from(e.dataTransfer.files);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length > 0) {
      const validFiles = imageFiles.filter(file => {
        if (file.size > 5 * 1024 * 1024) {
          message.error(`圖片 ${file.name} 超過5MB大小限制`);
          return false;
        }
        return true;
      });
      
      if (validFiles.length > 0) {
        setAttachedFiles(prev => [...prev, ...validFiles]);
        message.success(`📷 已拖放 ${validFiles.length} 張圖片`);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    // 檢查檔案類型和大小
    const validFiles = files.filter(file => {
      if (file.size > 5 * 1024 * 1024) { // 5MB限制
        message.error(`檔案 ${file.name} 超過5MB大小限制`);
        return false;
      }
      
      if (file.type.startsWith('image/')) {
        return true;
      }
      
      message.warning(`不支援的檔案類型: ${file.name}`);
      return false;
    });

    setAttachedFiles(prev => [...prev, ...validFiles]);
    
    // 清空input
    if (event.target) {
      event.target.value = '';
    }
  };

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const quickActions = [
    { text: '幫我新建一份合約', icon: '📋' },
    { text: '我要建立客戶資料', icon: '👤' },
    { text: '跳轉到合約查詢', icon: '🔍' },
    { text: '上傳名片建立客戶', icon: '📱' }
  ];

  return (
    <div style={{ padding: '16px', backgroundColor: '#fff', borderTop: '1px solid #f0f0f0' }}>
      {/* 附加檔案顯示 */}
      {attachedFiles.length > 0 && (
        <div style={{ marginBottom: '8px' }}>
          <Space wrap>
            {attachedFiles.map((file, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '4px 8px',
                  backgroundColor: '#f0f9ff',
                  borderRadius: '4px',
                  fontSize: '12px'
                }}
              >
                <PictureOutlined style={{ marginRight: '4px', color: '#1890ff' }} />
                <span>{file.name}</span>
                <Button
                  type="text"
                  size="small"
                  onClick={() => removeFile(index)}
                  style={{ marginLeft: '4px', minWidth: 'auto', padding: '0 4px' }}
                >
                  ✕
                </Button>
              </div>
            ))}
          </Space>
        </div>
      )}

      {/* 快捷操作建議 - 簡化版 */}
      {!hasUserMessages && (
        <div style={{ marginBottom: '12px' }}>
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '6px' }}>
            💡 快速操作：
          </div>
          <Space wrap size={6}>
            {quickActions.map((action, index) => (
              <Button
                key={index}
                type="text"
                size="small"
                style={{ 
                  fontSize: '11px', 
                  height: 'auto', 
                  padding: '3px 8px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '12px',
                  backgroundColor: '#fafafa'
                }}
                onClick={() => setInputValue(action.text)}
              >
                {action.icon} {action.text}
              </Button>
            ))}
          </Space>
        </div>
      )}

      {/* 輸入區域 */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
        <Input.TextArea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          onPaste={handlePaste}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          placeholder="請輸入訊息或直接貼上圖片...試試「幫我新建合約」"
          autoSize={{ minRows: 1, maxRows: 4 }}
          style={{ flex: 1 }}
        />
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {/* 檔案上傳按鈕 */}
          <Button
            type="text"
            icon={<PaperClipOutlined />}
            onClick={() => fileInputRef.current?.click()}
            title="上傳圖片 (支援名片識別)"
          />
          
          {/* 發送按鈕 */}
          <Button
            type="primary"
            icon={loading ? <LoadingOutlined /> : <SendOutlined />}
            onClick={handleSend}
            loading={loading}
            disabled={!inputValue.trim() && attachedFiles.length === 0}
          />
        </div>

        {/* 隱藏的檔案輸入 */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: 'none' }}
          onChange={handleFileSelect}
        />
      </div>

      {/* AI功能提示 - 僅在空白時顯示 */}
      {!hasUserMessages && (
        <div style={{ 
          marginTop: '6px', 
          fontSize: '10px', 
          color: '#ccc', 
          textAlign: 'center' 
        }}>
          🤖 多AI協作 | 📱 智能識別 | 🚀 自動化
        </div>
      )}
    </div>
  );
};

export default MessageInput;