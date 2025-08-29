import React from 'react';
import { Tag, Space, Progress } from 'antd';
import { RobotOutlined, EyeOutlined, MessageOutlined } from '@ant-design/icons';
import { AIStatus } from '../../types';

interface AIStatusIndicatorProps {
  status: AIStatus;
  processingMessage?: string;
}

const AIStatusIndicator: React.FC<AIStatusIndicatorProps> = ({ 
  status, 
  processingMessage 
}) => {
  const getStatusColor = (aiStatus: string) => {
    switch (aiStatus) {
      case 'processing':
        return 'processing';
      case 'error':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusText = (aiStatus: string) => {
    switch (aiStatus) {
      case 'processing':
        return '處理中';
      case 'error':
        return '錯誤';
      default:
        return '待命中';
    }
  };

  const isProcessing = status.chatAI === 'processing' || 
                     status.visionAI === 'processing' || 
                     status.coordinator === 'coordinating';

  return (
    <div style={{ 
      padding: '6px 8px', 
      backgroundColor: '#f8f9fa', 
      borderRadius: '4px',
      fontSize: '11px'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: isProcessing ? '6px' : '0'
      }}>
        <span style={{ fontWeight: 'bold', color: '#666' }}>
          🔄 AI狀態
        </span>
        <Space size={4}>
          <Tag color={getStatusColor(status.chatAI)} size="small" style={{ margin: 0, fontSize: '10px' }}>
            💬 {getStatusText(status.chatAI)}
          </Tag>
          <Tag color={getStatusColor(status.visionAI)} size="small" style={{ margin: 0, fontSize: '10px' }}>
            👁️ {getStatusText(status.visionAI)}
          </Tag>
        </Space>
      </div>

      {isProcessing && processingMessage && (
        <div>
          <div style={{ 
            fontSize: '10px', 
            color: '#666', 
            marginBottom: '4px' 
          }}>
            {processingMessage}
          </div>
          <Progress 
            percent={undefined} 
            size="small" 
            status="active"
            showInfo={false}
            strokeWidth={2}
          />
        </div>
      )}
    </div>
  );
};

export default AIStatusIndicator;