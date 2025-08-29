import React from 'react';
import { Typography, Table, Button, Space, Card, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import { PlusOutlined, EyeOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { mockCustomers } from '../../mock/data';
import { Customer } from '../../types';

const { Title } = Typography;

const CustomerList: React.FC = () => {
  const navigate = useNavigate();

  const columns = [
    {
      title: '客戶編號',
      dataIndex: 'customerNumber',
      key: 'customerNumber',
      width: 120
    },
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      width: 100
    },
    {
      title: '公司',
      dataIndex: 'company',
      key: 'company',
      ellipsis: true
    },
    {
      title: '職位',
      dataIndex: 'position',
      key: 'position',
      width: 120
    },
    {
      title: '聯絡方式',
      key: 'contact',
      width: 200,
      render: (record: Customer) => (
        <Space direction="vertical" size="small">
          <div style={{ fontSize: '12px' }}>
            <PhoneOutlined style={{ marginRight: '4px', color: '#1890ff' }} />
            {record.phone}
          </div>
          <div style={{ fontSize: '12px' }}>
            <MailOutlined style={{ marginRight: '4px', color: '#52c41a' }} />
            {record.email}
          </div>
        </Space>
      )
    },
    {
      title: '網站',
      dataIndex: 'website',
      key: 'website',
      width: 100,
      render: (website: string) => website ? (
        <Tag color="blue">有網站</Tag>
      ) : (
        <Tag color="gray">無網站</Tag>
      )
    },
    {
      title: '建立日期',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 110,
      render: (date: string) => new Date(date).toLocaleDateString('zh-TW')
    },
    {
      title: '操作',
      key: 'actions',
      width: 100,
      render: (record: Customer) => (
        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => console.log('查看客戶', record.id)}
          >
            查看
          </Button>
        </Space>
      )
    }
  ];

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '24px'
      }}>
        <Title level={2} style={{ margin: 0 }}>
          👥 客戶管理
        </Title>
        <Space>
          <Button
            type="default"
            onClick={() => console.log('上傳名片識別')}
            style={{ marginRight: '8px' }}
          >
            📱 名片識別建客戶
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate('/customers/create')}
            size="large"
          >
            新增客戶
          </Button>
        </Space>
      </div>

      <Card>
        <Table
          columns={columns}
          dataSource={mockCustomers}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `第 ${range[0]}-${range[1]} 條，共 ${total} 條記錄`
          }}
          scroll={{ x: 1000 }}
        />
      </Card>
    </div>
  );
};

export default CustomerList;