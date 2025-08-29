import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { ConfigProvider, message } from 'antd';
import zhTW from 'antd/es/locale/zh_TW';
import { MainLayout } from './components/Layout';
import { Home } from './pages/Home';
import { ContractList, ContractForm } from './pages/Contracts';
import { CustomerList, CustomerForm } from './pages/Customers';
import { validateAIConfig } from './config/aiConfig';
import './App.css';

// AI導航處理組件
const AINavigationHandler: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    // 監聽AI導航事件
    const handleAINavigation = (event: any) => {
      if (event.detail?.targetPath) {
        navigate(event.detail.targetPath);
        message.success(`🤖 AI助理已為您跳轉至目標頁面`);
      }
    };

    window.addEventListener('ai-navigation', handleAINavigation);
    
    return () => {
      window.removeEventListener('ai-navigation', handleAINavigation);
    };
  }, [navigate]);

  return <>{children}</>;
};

function App() {
  useEffect(() => {
    // 啟動時驗證AI配置
    validateAIConfig();
  }, []);

  return (
    <ConfigProvider locale={zhTW}>
      <Router>
        <AINavigationHandler>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/contracts" element={<ContractList />} />
              <Route path="/contracts/create" element={<ContractForm />} />
              <Route path="/customers" element={<CustomerList />} />
              <Route path="/customers/create" element={<CustomerForm />} />
            </Routes>
          </MainLayout>
        </AINavigationHandler>
      </Router>
    </ConfigProvider>
  );
}

export default App;
