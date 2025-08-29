import React, { useState } from 'react';
import { 
  Typography, 
  Form, 
  Input, 
  Button, 
  Space, 
  Card,
  message,
  Alert
} from 'antd';
import { useNavigate } from 'react-router-dom';
import { SaveOutlined, ArrowLeftOutlined, RobotOutlined } from '@ant-design/icons';
import { generateCustomerNumber } from '../../mock/data';
import { useAIIntegration } from '../../hooks/useAIIntegration';

const { Title } = Typography;

interface CustomerFormProps {
  aiFilledData?: any; // AI自動填入的資料
}

const CustomerForm: React.FC<CustomerFormProps> = ({ aiFilledData }) => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [isAIFilled, setIsAIFilled] = useState(false);

  // 使用AI整合Hook
  const { currentPath } = useAIIntegration({
    onFormFill: (aiData) => {
      form.setFieldsValue({
        name: aiData.name || '',
        company: aiData.company || '',
        position: aiData.position || '',
        phone: aiData.phone || '',
        email: aiData.email || '',
        address: aiData.address || '',
        website: aiData.website || ''
      });
      
      setIsAIFilled(true);
    }
  });

  const handleSubmit = async (values: any) => {
    setLoading(true);
    
    try {
      // 模擬API調用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('新建客戶:', {
        ...values,
        customerNumber: generateCustomerNumber(),
        createdAt: new Date().toISOString()
      });
      
      message.success('客戶建立成功！');
      navigate('/customers');
      
    } catch (error) {
      message.error('建立客戶失敗，請稍後重試');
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
          onClick={() => navigate('/customers')}
          style={{ marginRight: '16px' }}
        >
          返回列表
        </Button>
        <Title level={2} style={{ margin: 0 }}>
          👤 建立客戶
        </Title>
      </div>

      {isAIFilled && (
        <Alert
          message="🤖 AI智能填表完成"
          description="AI已根據名片識別結果自動填入資料，請仔細確認資訊的準確性。您可以隨時修改任何欄位。"
          type="success"
          showIcon
          closable
          style={{ marginBottom: '24px' }}
          icon={<RobotOutlined />}
        />
      )}

      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            customerNumber: generateCustomerNumber()
          }}
          style={{ maxWidth: '800px' }}
        >
          <Form.Item
            label="客戶編號"
            name="customerNumber"
          >
            <Input
              size="large"
              disabled
              style={{ backgroundColor: '#f5f5f5' }}
            />
          </Form.Item>

          <Form.Item
            label="姓名"
            name="name"
            rules={[{ required: true, message: '請輸入姓名' }]}
          >
            <Input
              size="large"
              placeholder="請輸入客戶姓名"
            />
          </Form.Item>

          <Form.Item
            label="公司名稱"
            name="company"
            rules={[{ required: true, message: '請輸入公司名稱' }]}
          >
            <Input
              size="large"
              placeholder="請輸入公司名稱"
            />
          </Form.Item>

          <Form.Item
            label="職位"
            name="position"
          >
            <Input
              size="large"
              placeholder="請輸入職位"
            />
          </Form.Item>

          <Form.Item
            label="電話"
            name="phone"
            rules={[{ required: true, message: '請輸入電話號碼' }]}
          >
            <Input
              size="large"
              placeholder="請輸入電話號碼"
            />
          </Form.Item>

          <Form.Item
            label="電子郵件"
            name="email"
            rules={[
              { required: true, message: '請輸入電子郵件' },
              { type: 'email', message: '請輸入有效的電子郵件格式' }
            ]}
          >
            <Input
              size="large"
              placeholder="請輸入電子郵件"
            />
          </Form.Item>

          <Form.Item
            label="地址"
            name="address"
          >
            <Input.TextArea
              rows={3}
              placeholder="請輸入聯絡地址"
            />
          </Form.Item>

          <Form.Item
            label="網站"
            name="website"
            rules={[
              { type: 'url', message: '請輸入有效的網站URL格式' }
            ]}
          >
            <Input
              size="large"
              placeholder="請輸入公司網站 (選填)"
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
                儲存客戶
              </Button>
              <Button
                size="large"
                onClick={() => navigate('/customers')}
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

export default CustomerForm;