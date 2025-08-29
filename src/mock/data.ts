import { Announcement, Contract, Customer } from '../types';

// 公告數據
export const mockAnnouncements: Announcement[] = [
  {
    id: "1",
    title: "🚀 AI協作系統上線",
    content: "歡迎體驗多AI協作功能！支援智能名片識別、語音操作等先進功能。",
    priority: "high",
    publishDate: "2025-08-28T10:00:00Z",
    author: "系統管理員"
  },
  {
    id: "2", 
    title: "🤖 AI助手使用指南",
    content: "右下角AI助手支援自然語言操作，可協助頁面跳轉、表單填寫、名片識別等功能。",
    priority: "medium",
    publishDate: "2025-08-28T09:00:00Z",
    author: "產品團隊"
  }
];

// 合約數據
export const mockContracts: Contract[] = [
  {
    id: "1",
    contractNumber: "CT-2025-0001",
    customerName: "ABC科技公司",
    title: "軟體開發合約",
    content: "企業管理系統開發與維護服務",
    startDate: "2025-01-01",
    endDate: "2025-12-31", 
    amount: 500000,
    status: "active",
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-15T10:30:00Z"
  },
  {
    id: "2",
    contractNumber: "CT-2025-0002", 
    customerName: "XYZ貿易有限公司",
    title: "系統整合服務合約",
    content: "ERP系統整合與客製化開發",
    startDate: "2025-02-01",
    endDate: "2025-08-31",
    amount: 300000,
    status: "draft",
    createdAt: "2025-01-20T14:20:00Z",
    updatedAt: "2025-01-25T16:45:00Z"
  }
];

// 客戶數據
export const mockCustomers: Customer[] = [
  {
    id: "1",
    customerNumber: "CU-2025-0001", 
    name: "王大明",
    company: "ABC科技公司",
    position: "技術總監",
    phone: "02-1234-5678",
    email: "wang.daming@abc.com.tw",
    address: "台北市信義區信義路100號12樓",
    website: "https://www.abc.com.tw",
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-10T15:20:00Z"
  },
  {
    id: "2",
    customerNumber: "CU-2025-0002",
    name: "李小華",
    company: "XYZ貿易有限公司", 
    position: "業務經理",
    phone: "02-9876-5432",
    email: "lee.xiaohua@xyz.com.tw",
    address: "新北市板橋區中山路200號5樓",
    createdAt: "2025-01-15T11:30:00Z",
    updatedAt: "2025-01-20T09:15:00Z"
  },
  {
    id: "3",
    customerNumber: "CU-2025-0003",
    name: "陳志偉",
    company: "創新科技股份有限公司",
    position: "執行長",
    phone: "03-1111-2222", 
    email: "chen.zhiwei@innovation.com.tw",
    address: "桃園市中壢區復興路300號",
    website: "https://www.innovation.com.tw",
    createdAt: "2025-01-25T14:45:00Z",
    updatedAt: "2025-01-25T14:45:00Z"
  }
];

// 生成新的ID
export const generateId = () => Date.now().toString();

// 生成合約編號
export const generateContractNumber = () => {
  const year = new Date().getFullYear();
  const count = mockContracts.length + 1;
  return `CT-${year}-${count.toString().padStart(4, '0')}`;
};

// 生成客戶編號
export const generateCustomerNumber = () => {
  const year = new Date().getFullYear();
  const count = mockCustomers.length + 1;
  return `CU-${year}-${count.toString().padStart(4, '0')}`;
};