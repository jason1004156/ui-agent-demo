import React, { useState } from 'react';
import { 
  Typography, 
  Form, 
  Input, 
  Select, 
  DatePicker, 
  InputNumber, 
  Button, 
  Space, 
  Card,
  message
} from 'antd';
import { useNavigate } from 'react-router-dom';
import { SaveOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { mockCustomers, generateContractNumber } from '../../mock/data';
import dayjs from 'dayjs';

const { Title } = Typography;
const { TextArea } = Input;
const { RangePicker } = DatePicker;

const ContractForm: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const customerOptions = mockCustomers.map(customer => ({
    value: customer.id,
    label: `${customer.name} (${customer.company})`
  }));

  const statusOptions = [
    { value: 'draft', label: '草稿' },
    { value: 'active', label: '進行中' },
    { value: 'completed', label: '已完成' },
    { value: 'cancelled', label: '已取消' }
  ];

  const handleSubmit = async (values: any) => {
    setLoading(true);
    
    try {
      // 模擬API調用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('新建合約:', {
        ...values,
        contractNumber: generateContractNumber(),
        startDate: values.dateRange[0].format('YYYY-MM-DD'),
        endDate: values.dateRange[1].format('YYYY-MM-DD')
      });
      
      message.success('合約建立成功！');
      navigate('/contracts');
      
    } catch (error) {
      message.error('建立合約失敗，請稍後重試');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        marginBottom: '24px'
      }}>
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/contracts')}
          style={{ marginRight: '16px' }}
        >
          返回列表
        </Button>
        <Title level={2} style={{ margin: 0 }}>
          📝 建立合約
        </Title>
      </div>

      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            status: 'draft',
            contractNumber: generateContractNumber()
          }}
          style={{ maxWidth: '800px' }}
        >
          <Form.Item
            label="合約編號"
            name="contractNumber"
            rules={[{ required: true, message: '請輸入合約編號' }]}
          >
            <Input
              size="large"
              disabled
              style={{ backgroundColor: '#f5f5f5' }}
            />
          </Form.Item>

          <Form.Item
            label="客戶名稱"
            name="customerId"
            rules={[{ required: true, message: '請選擇客戶' }]}
          >
            <Select
              size="large"
              placeholder="請選擇客戶"
              options={customerOptions}
              showSearch
              filterOption={(input, option) =>
                option?.label.toLowerCase().includes(input.toLowerCase()) ?? false
              }
            />
          </Form.Item>

          <Form.Item
            label="合約標題"
            name="title"
            rules={[{ required: true, message: '請輸入合約標題' }]}
          >
            <Input
              size="large"
              placeholder="請輸入合約標題"
            />
          </Form.Item>

          <Form.Item
            label="合約內容"
            name="content"
            rules={[{ required: true, message: '請輸入合約內容' }]}
          >
            <TextArea
              rows={6}
              placeholder="請詳細描述合約內容、服務範圍、交付條件等"
            />
          </Form.Item>

          <Form.Item
            label="合約期間"
            name="dateRange"
            rules={[{ required: true, message: '請選擇合約期間' }]}
          >
            <RangePicker
              size="large"
              style={{ width: '100%' }}
              format="YYYY-MM-DD"
              placeholder={['開始日期', '結束日期']}
            />
          </Form.Item>

          <Form.Item
            label="合約金額"
            name="amount"
            rules={[{ required: true, message: '請輸入合約金額' }]}
          >
            <InputNumber
              size="large"
              style={{ width: '100%' }}
              placeholder="請輸入金額"
              formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value?.replace(/\$\s?|(,*)/g, '') || ''}
              min={0}
            />
          </Form.Item>

          <Form.Item
            label="合約狀態"
            name="status"
            rules={[{ required: true, message: '請選擇合約狀態' }]}
          >
            <Select
              size="large"
              options={statusOptions}
            />
          </Form.Item>

          <Form.Item style={{ marginTop: '32px' }}>
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                icon={<SaveOutlined />}
                loading={loading}
              >
                儲存合約
              </Button>
              <Button
                size="large"
                onClick={() => navigate('/contracts')}
              >
                取消
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default ContractForm;