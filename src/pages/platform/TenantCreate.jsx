import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Form, Input, Select, Button, Typography, message, Row, Col } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'

export default function TenantCreate() {
  const navigate = useNavigate()
  const [form] = Form.useForm()

  const onFinish = (values) => {
    console.log('创建租户:', values)
    message.success('租户创建成功，初始密码已发送至联系人手机')
    setTimeout(() => navigate('/platform/tenants'), 500)
  }

  return (
    <div>
      <div className="page-header">
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/platform/tenants')}>返回</Button>
          <Typography.Title level={4} style={{ margin: 0 }}>创建新租户</Typography.Title>
        </Space>
      </div>
      <Card>
        <Form form={form} layout="vertical" onFinish={onFinish} style={{ maxWidth: 640 }}>
          <Typography.Title level={5}>企业信息</Typography.Title>
          <Row gutter={16}>
            <Col span={24}><Form.Item name="companyName" label="企业名称" rules={[{ required: true, message: '请输入企业名称' }]}><Input placeholder="请输入企业全称" /></Form.Item></Col>
            <Col span={12}><Form.Item name="creditCode" label="统一社会信用代码"><Input placeholder="请输入统一社会信用代码" /></Form.Item></Col>
            <Col span={12}><Form.Item name="plan" label="套餐方案" rules={[{ required: true, message: '请选择套餐方案' }]}><Select placeholder="选择套餐方案" options={[{ label: '基础版 - ¥999/月', value: 'basic' }, { label: '标准版 - ¥3,999/月', value: 'standard' }, { label: '旗舰版 - ¥9,999/月', value: 'premium' }]} /></Form.Item></Col>
          </Row>
          <Typography.Title level={5} style={{ marginTop: 24 }}>联系人信息</Typography.Title>
          <Row gutter={16}>
            <Col span={8}><Form.Item name="contactName" label="联系人姓名" rules={[{ required: true, message: '请输入联系人' }]}><Input placeholder="请输入联系人姓名" /></Form.Item></Col>
            <Col span={8}><Form.Item name="contactPhone" label="手机号" rules={[{ required: true, message: '请输入手机号' }]}><Input placeholder="请输入手机号" /></Form.Item></Col>
            <Col span={8}><Form.Item name="contactEmail" label="邮箱"><Input placeholder="请输入邮箱（选填）" /></Form.Item></Col>
          </Row>
          <Form.Item style={{ marginTop: 24 }}>
            <Button type="primary" htmlType="submit" size="large">确认创建</Button>
            <Button style={{ marginLeft: 12 }} size="large" onClick={() => navigate('/platform/tenants')}>取消</Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}
