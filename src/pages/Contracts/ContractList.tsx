import React from 'react';
import { Typography, Table, Tag, Button, Space, Card } from 'antd';
import { useNavigate } from 'react-router-dom';
import { PlusOutlined, EyeOutlined } from '@ant-design/icons';
import { mockContracts } from '../../mock/data';
import { Contract } from '../../types';

const { Title } = Typography;

const ContractList: React.FC = () => {
  const navigate = useNavigate();

  const statusColorMap = {
    'draft': 'orange',
    'active': 'green',
    'completed': 'blue',
    'cancelled': 'red'
  };

  const statusTextMap = {
    'draft': '草稿',
    'active': '進行中',
    'completed': '已完成',
    'cancelled': '已取消'
  };

  const columns = [
    {
      title: '合約編號',
      dataIndex: 'contractNumber',
      key: 'contractNumber',
      width: 140
    },
    {
      title: '客戶名稱',
      dataIndex: 'customerName',
      key: 'customerName',
      width: 180
    },
    {
      title: '合約標題',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true
    },
    {
      title: '金額',
      dataIndex: 'amount',
      key: 'amount',
      width: 120,
      render: (amount: number) => `$${amount.toLocaleString()}`
    },
    {
      title: '開始日期',
      dataIndex: 'startDate',
      key: 'startDate',
      width: 110,
      render: (date: string) => new Date(date).toLocaleDateString('zh-TW')
    },
    {
      title: '結束日期',
      dataIndex: 'endDate',
      key: 'endDate',
      width: 110,
      render: (date: string) => new Date(date).toLocaleDateString('zh-TW')
    },
    {
      title: '狀態',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status: keyof typeof statusColorMap) => (
        <Tag color={statusColorMap[status]}>
          {statusTextMap[status]}
        </Tag>
      )
    },
    {
      title: '操作',
      key: 'actions',
      width: 100,
      render: (record: Contract) => (
        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => console.log('查看合約', record.id)}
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
          📋 合約管理
        </Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/contracts/create')}
          size="large"
        >
          新建合約
        </Button>
      </div>

      <Card>
        <Table
          columns={columns}
          dataSource={mockContracts}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `第 ${range[0]}-${range[1]} 條，共 ${total} 條記錄`
          }}
          scroll={{ x: 800 }}
        />
      </Card>
    </div>
  );
};

export default ContractList;