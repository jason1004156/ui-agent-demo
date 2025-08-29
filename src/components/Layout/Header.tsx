import React from 'react';
import { Layout, Menu, Typography } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { HomeOutlined, FileTextOutlined, UserOutlined } from '@ant-design/icons';

const { Header: AntHeader } = Layout;
const { Title } = Typography;

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: '首頁'
    },
    {
      key: '/contracts',
      icon: <FileTextOutlined />,
      label: '合約管理',
      children: [
        {
          key: '/contracts',
          label: '合約查詢'
        },
        {
          key: '/contracts/create',
          label: '建立合約'
        }
      ]
    },
    {
      key: '/customers',
      icon: <UserOutlined />,
      label: '客戶管理',
      children: [
        {
          key: '/customers',
          label: '客戶查詢'
        },
        {
          key: '/customers/create',
          label: '建立客戶'
        }
      ]
    }
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  return (
    <AntHeader style={{ 
      backgroundColor: '#fff', 
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ 
          fontSize: '24px', 
          marginRight: '16px',
          color: '#1890ff'
        }}>
          🏢
        </div>
        <Title level={4} style={{ margin: 0, color: '#1890ff' }}>
          企業管理系統
        </Title>
      </div>
      
      <Menu
        mode="horizontal"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={handleMenuClick}
        style={{ 
          border: 'none',
          backgroundColor: 'transparent',
          flex: 1,
          justifyContent: 'center'
        }}
      />
      
      <div style={{ 
        fontSize: '12px', 
        color: '#666',
        display: 'flex',
        alignItems: 'center'
      }}>
        <span style={{ marginRight: '8px' }}>🤖</span>
        AI協作Demo
      </div>
    </AntHeader>
  );
};

export default Header;