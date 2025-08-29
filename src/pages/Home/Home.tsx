import React from 'react';
import { Typography, Card, Row, Col, Alert, Button, Space } from 'antd';
import { useNavigate } from 'react-router-dom';
import { 
  FileTextOutlined, 
  UserOutlined, 
  PlusOutlined,
  RobotOutlined 
} from '@ant-design/icons';
import { mockAnnouncements } from '../../mock/data';

const { Title, Paragraph } = Typography;

const Home: React.FC = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: '合約查詢',
      description: '查看所有合約列表',
      icon: <FileTextOutlined style={{ fontSize: '24px', color: '#1890ff' }} />,
      path: '/contracts'
    },
    {
      title: '新建合約',
      description: '建立新的合約',
      icon: <PlusOutlined style={{ fontSize: '24px', color: '#52c41a' }} />,
      path: '/contracts/create'
    },
    {
      title: '客戶查詢',
      description: '查看所有客戶列表',
      icon: <UserOutlined style={{ fontSize: '24px', color: '#722ed1' }} />,
      path: '/customers'
    },
    {
      title: '新增客戶',
      description: '建立新的客戶資料',
      icon: <PlusOutlined style={{ fontSize: '24px', color: '#fa8c16' }} />,
      path: '/customers/create'
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: '32px', textAlign: 'center' }}>
        <Title level={2}>
          <RobotOutlined style={{ color: '#1890ff', marginRight: '8px' }} />
          歡迎使用企業管理系統
        </Title>
        <Paragraph type="secondary" style={{ fontSize: '16px' }}>
          支援AI智能助手的現代化企業管理平台
        </Paragraph>
      </div>

      {/* 系統公告 */}
      <Card 
        title="📢 系統公告" 
        style={{ marginBottom: '24px' }}
        headStyle={{ backgroundColor: '#f0f9ff' }}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          {mockAnnouncements.map(announcement => (
            <Alert
              key={announcement.id}
              message={announcement.title}
              description={announcement.content}
              type={announcement.priority === 'high' ? 'info' : 'success'}
              showIcon
              style={{ marginBottom: '8px' }}
            />
          ))}
        </Space>
      </Card>

      {/* AI功能展示區 */}
      <Card 
        title="🤖 AI智能助手功能" 
        style={{ marginBottom: '24px' }}
        headStyle={{ backgroundColor: '#f6ffed' }}
      >
        <Row gutter={[16, 16]}>
          <Col span={8}>
            <Card size="small" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>💬</div>
              <Title level={5}>智能對話</Title>
              <Paragraph type="secondary">
                自然語言理解，智能執行系統操作
              </Paragraph>
            </Card>
          </Col>
          <Col span={8}>
            <Card size="small" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>👁️</div>
              <Title level={5}>圖像識別</Title>
              <Paragraph type="secondary">
                名片OCR識別，自動提取結構化資料
              </Paragraph>
            </Card>
          </Col>
          <Col span={8}>
            <Card size="small" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>⚡</div>
              <Title level={5}>自動化流程</Title>
              <Paragraph type="secondary">
                AI協作完成複雜業務流程
              </Paragraph>
            </Card>
          </Col>
        </Row>
        
        <Alert
          message="💡 使用提示"
          description="點擊右下角AI助手，體驗「幫我新建合約」或上傳名片圖片進行智能識別！"
          type="warning"
          showIcon
          style={{ marginTop: '16px' }}
        />
      </Card>

      {/* 快捷操作 */}
      <Card title="🚀 快捷操作">
        <Row gutter={[16, 16]}>
          {quickActions.map((action, index) => (
            <Col xs={24} sm={12} md={6} key={index}>
              <Card
                hoverable
                size="small"
                style={{ textAlign: 'center', height: '140px' }}
                onClick={() => navigate(action.path)}
                bodyStyle={{ 
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  height: '100%'
                }}
              >
                <div style={{ marginBottom: '8px' }}>
                  {action.icon}
                </div>
                <Title level={5} style={{ margin: '4px 0' }}>
                  {action.title}
                </Title>
                <Paragraph 
                  type="secondary" 
                  style={{ 
                    margin: 0, 
                    fontSize: '12px',
                    lineHeight: '1.2'
                  }}
                >
                  {action.description}
                </Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>
    </div>
  );
};

export default Home;