import React from 'react';
import { Avatar, Space, Typography, Tag, Image } from 'antd';
import { UserOutlined, RobotOutlined, EyeOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { ChatMessage } from '../../types';

const { Text } = Typography;

interface MessageListProps {
  messages: ChatMessage[];
}

const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  const getMessageIcon = (type: string) => {
    switch (type) {
      case 'user':
        return <Avatar size="small" icon={<UserOutlined />} style={{ backgroundColor: '#1890ff' }} />;
      case 'ai':
        return <Avatar size="small" icon={<RobotOutlined />} style={{ backgroundColor: '#52c41a' }} />;
      case 'system':
        return <Avatar size="small" icon={<InfoCircleOutlined />} style={{ backgroundColor: '#faad14' }} />;
      default:
        return <Avatar size="small" icon={<RobotOutlined />} style={{ backgroundColor: '#d9d9d9' }} />;
    }
  };

  const formatTime = (timestamp: Date) => {
    return timestamp.toLocaleTimeString('zh-TW', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const renderMessage = (message: ChatMessage) => {
    const isUser = message.type === 'user';
    const isSystem = message.type === 'system';
    
    return (
      <div
        key={message.id}
        style={{
          display: 'flex',
          justifyContent: isUser ? 'flex-end' : 'flex-start',
          marginBottom: '16px'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            maxWidth: '85%',
            flexDirection: isUser ? 'row-reverse' : 'row'
          }}
        >
          <div style={{ margin: isUser ? '0 0 0 8px' : '0 8px 0 0' }}>
            {getMessageIcon(message.type)}
          </div>
          
          <div
            style={{
              backgroundColor: isUser ? '#1890ff' : isSystem ? '#fff7e6' : '#f6ffed',
              color: isUser ? '#fff' : '#333',
              padding: '8px 12px',
              borderRadius: '8px',
              boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
              border: isSystem ? '1px solid #ffd666' : 'none'
            }}
          >
            <div>{message.content}</div>
            
            {/* 顯示上傳的檔案 */}
            {message.files && message.files.length > 0 && (
              <div style={{ marginTop: '8px' }}>
                {message.files.map((file, index) => (
                  <div key={index}>
                    {file.type.startsWith('image/') ? (
                      <div>
                        <Image
                          src={URL.createObjectURL(file)}
                          alt="uploaded image"
                          style={{ maxWidth: '150px', maxHeight: '100px' }}
                          preview={true}
                        />
                        <div style={{ fontSize: '11px', opacity: 0.8, marginTop: '4px' }}>
                          📷 {file.name}
                        </div>
                      </div>
                    ) : (
                      <Tag>📎 {file.name}</Tag>
                    )}
                  </div>
                ))}
              </div>
            )}
            
            <div
              style={{
                fontSize: '10px',
                opacity: 0.7,
                marginTop: '4px',
                textAlign: 'right'
              }}
            >
              {formatTime(message.timestamp)}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        height: '100%',
        overflowY: 'auto', 
        padding: '12px',
        backgroundColor: '#fafafa',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {messages.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            color: '#999',
            margin: 'auto',
            padding: '20px'
          }}
        >
          <RobotOutlined style={{ fontSize: '28px', marginBottom: '8px' }} />
          <div style={{ fontSize: '14px', marginBottom: '4px' }}>
            您好！我是AI智能助理
          </div>
          <div style={{ fontSize: '11px', color: '#ccc' }}>
            配備專業視覺識別能力
          </div>
        </div>
      ) : (
        <div style={{ flex: 1 }}>
          {messages.map(renderMessage)}
        </div>
      )}
    </div>
  );
};

export default MessageList;