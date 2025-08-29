# 企業內部系統Demo - AI協作架構

![AI協作系統](https://img.shields.io/badge/AI-多AI協作-blue) ![React](https://img.shields.io/badge/React-18-61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6) ![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-412991)

## 🎯 專案概述

這是一個展示**多AI協作架構**的企業管理系統Demo，整合了OpenAI GPT-4 Turbo與Vision API，實現真正的AI驅動業務流程自動化。

### ⭐ 核心特色

- 🤖 **真實AI整合** - OpenAI GPT-4 Turbo + Vision API
- 👁️ **專業AI分工** - 對話AI與視覺AI各司其職
- 🔄 **智能協作** - AI協調中樞統一調度
- 📱 **名片識別** - OCR + 語義理解 + 自動填表
- 🚀 **自動化流程** - AI協作完成複雜業務場景

## 🛠️ 技術架構

```
┌─────────────────────────────────────────────────────────────┐
│                    前端用戶介面層                            │
├─────────────────────────────────────────────────────────────┤
│                聊天機器人組件 (ChatBot UI)                    │
├─────────────────────────────────────────────────────────────┤
│                    AI協調中樞層                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              AI Orchestrator                        │   │
│  │  ├── Session Manager (會話管理)                     │   │
│  │  ├── Intent Router (意圖路由)                       │   │
│  │  ├── AI Coordinator (AI協調器)                      │   │
│  │  └── Result Integrator (結果整合)                   │   │
│  └─────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│                    專業AI服務層                              │
│  ┌──────────────────────┐  ┌──────────────────────────┐   │
│  │    對話AI (Chat AI)    │  │   視覺AI (Vision AI)      │   │
│  │ ├─ GPT-4 Turbo       │  │ ├─ GPT-4 Vision          │   │
│  │ ├─ 意圖識別          │  │ ├─ OCR文字識別            │   │
│  │ ├─ 對話生成          │  │ ├─ 版面分析               │   │
│  │ └─ 上下文記憶        │  │ └─ 結構化輸出             │   │
│  └──────────────────────┘  └──────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 🏗️ 技術棧

- **前端框架**: React 18 + TypeScript + Vite
- **UI庫**: Ant Design 5
- **路由**: React Router v6
- **AI服務**: OpenAI GPT-4 Turbo + Vision API
- **狀態管理**: React Hooks + Context API

## 🚀 快速開始

### 1. 環境準備

```bash
# 克隆專案
git clone <repository-url>
cd ui-agent-demo

# 安裝依賴
npm install
```

### 2. 配置OpenAI API

1. 複製環境變數檔案：
```bash
cp .env.example .env.local
```

2. 編輯 `.env.local` 並填入您的OpenAI API金鑰：
```env
VITE_OPENAI_API_KEY=sk-your-openai-api-key-here
VITE_OPENAI_ORG_ID=org-your-organization-id
```

### 3. 啟動應用

```bash
# 開發模式
npm run dev

# 建置
npm run build

# 預覽建置結果
npm run preview
```

應用將在 `http://localhost:5173` 啟動

## 🎬 Demo展示

### 🌟 核心展示場景

#### 1. 智能頁面導航
```
用戶: "幫我新建一份合約"
AI: 自動跳轉到 /contracts/create
```

#### 2. AI名片識別建客戶 ⭐️
```
用戶: [上傳名片圖片] + "用這張名片建立客戶"
AI流程:
  1. 👁️ 視覺AI進行OCR識別
  2. 🤖 對話AI規劃後續操作  
  3. 🚀 自動跳轉至客戶建立頁面
  4. 📝 自動填寫表單資料
```

#### 3. 多AI協作監控
- 實時顯示AI處理狀態
- 展示AI間協作流程
- 透明化AI決策過程

### 📱 使用方式

1. **開啟聊天機器人** - 點擊右下角浮動按鈕
2. **語音指令導航** - 說出「我要建立合約」、「跳轉到客戶管理」
3. **智能名片識別** - 上傳名片圖片，AI自動識別並建立客戶
4. **觀察AI協作** - 查看AI狀態指示器，了解協作過程

## 📁 專案結構

```
src/
├── components/           # React組件
│   ├── Layout/          # 版面配置
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── MainLayout.tsx
│   └── ChatBot/         # 聊天機器人
│       ├── ChatBot.tsx
│       ├── MessageList.tsx
│       ├── MessageInput.tsx
│       └── AIStatusIndicator.tsx
├── pages/               # 頁面組件
│   ├── Home/           # 首頁
│   ├── Contracts/      # 合約管理
│   └── Customers/      # 客戶管理
├── services/           # AI服務層
│   ├── AIOrchestrator.ts        # AI協調中樞
│   ├── ChatAIService.ts         # 對話AI服務
│   └── OpenAIVisionService.ts   # 視覺AI服務
├── config/
│   └── aiConfig.ts     # AI配置
├── types/
│   └── index.ts        # TypeScript類型
├── hooks/
│   └── useAIIntegration.ts  # AI整合Hook
├── mock/
│   └── data.ts         # Mock數據
└── utils/              # 工具函數
```

## 🎯 主要功能

### 業務功能
- ✅ **首頁** - 系統公告、快捷操作、AI功能展示
- ✅ **合約管理** - 合約列表查詢、新建合約表單
- ✅ **客戶管理** - 客戶列表查詢、新建客戶表單

### AI功能
- ✅ **智能對話** - 自然語言系統操作
- ✅ **頁面導航** - AI理解意圖並執行跳轉
- ✅ **名片識別** - OCR + 語義理解 + 自動填表
- ✅ **協作監控** - 實時AI狀態顯示
- ✅ **錯誤處理** - 智能降級與提示

## 🚨 注意事項

### 重要提醒
1. **API金鑰** - 需要有效的OpenAI API金鑰才能使用AI功能
2. **網路連接** - AI功能需要穩定的網路連接
3. **瀏覽器支援** - 建議使用現代瀏覽器 (Chrome 90+, Firefox 88+)
4. **檔案上傳** - 僅支援圖片格式，最大5MB

### 成本控制
- 對話AI: ~$0.01-0.03 per request
- 視覺AI: ~$0.01-0.04 per image
- 建議在開發環境設定usage limits

---

**🎯 展示重點**: 真實的多AI協作架構，展現現代AI技術在企業應用中的無限可能！

**版本**: Demo v1.0  
**更新日期**: 2025年8月28日
