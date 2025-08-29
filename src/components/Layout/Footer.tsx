import React from 'react';
import { Layout, Typography } from 'antd';

const { Footer: AntFooter } = Layout;
const { Text } = Typography;

const Footer: React.FC = () => {
  return (
    <AntFooter style={{ 
      textAlign: 'center',
      backgroundColor: '#f0f2f5',
      borderTop: '1px solid #d9d9d9'
    }}>
      <Text type="secondary">
        企業管理系統 Demo © 2025 - 展示AI協作架構
      </Text>
      <br />
      <Text type="secondary" style={{ fontSize: '12px' }}>
        🤖 支援多AI協作 | 📱 智能名片識別 | 🚀 自動化流程
      </Text>
    </AntFooter>
  );
};

export default Footer;