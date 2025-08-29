import React from 'react';
import { Layout } from 'antd';
import Header from './Header';
import Footer from './Footer';
import { ChatBot } from '../ChatBot';

const { Content } = Layout;

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <Layout style={{ minHeight: '100vh', height: '100vh' }}>
      <Header />
      <Content style={{ 
        padding: '24px',
        backgroundColor: '#f0f2f5',
        flex: 1,
        overflow: 'auto'
      }}>
        <div style={{
          backgroundColor: '#fff',
          padding: '24px',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          minHeight: 'calc(100vh - 200px)'
        }}>
          {children}
        </div>
      </Content>
      <Footer />
      
      {/* AI聊天機器人 */}
      <ChatBot />
    </Layout>
  );
};

export default MainLayout;