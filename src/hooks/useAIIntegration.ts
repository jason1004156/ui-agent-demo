import { useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { message } from 'antd';

export interface AINavigationOptions {
  onNavigate?: (path: string) => void;
  onFormFill?: (data: any) => void;
}

export const useAIIntegration = (options: AINavigationOptions = {}) => {
  const navigate = useNavigate();
  const location = useLocation();

  // 處理AI導航請求
  const handleAINavigation = useCallback((targetPath: string) => {
    if (location.pathname !== targetPath) {
      navigate(targetPath);
      message.info(`🤖 AI助理已為您跳轉至 ${getPathDisplayName(targetPath)}`);
    }
    
    if (options.onNavigate) {
      options.onNavigate(targetPath);
    }
  }, [navigate, location.pathname, options]);

  // 處理AI表單填寫
  const handleAIFormFill = useCallback((formData: any) => {
    if (options.onFormFill) {
      options.onFormFill(formData);
      message.success('🤖 AI已自動填入識別的資料');
    }
  }, [options]);

  useEffect(() => {
    // 監聽AI表單填寫事件 (導航事件已在App.tsx處理)
    const handleFormFillEvent = (event: any) => {
      if (event.detail?.formType && event.detail?.data) {
        handleAIFormFill(event.detail.data);
      }
    };

    window.addEventListener('ai-form-fill', handleFormFillEvent);

    return () => {
      window.removeEventListener('ai-form-fill', handleFormFillEvent);
    };
  }, [handleAINavigation, handleAIFormFill]);

  return {
    currentPath: location.pathname,
    triggerNavigation: handleAINavigation,
    triggerFormFill: handleAIFormFill
  };
};

// 路徑顯示名稱映射
const getPathDisplayName = (path: string): string => {
  const pathMap: { [key: string]: string } = {
    '/': '首頁',
    '/contracts': '合約查詢',
    '/contracts/create': '合約建立',
    '/customers': '客戶查詢',
    '/customers/create': '客戶建立'
  };
  
  return pathMap[path] || path;
};