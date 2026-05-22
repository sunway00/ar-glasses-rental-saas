import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Form, Input, Button, Typography, Space, message, Row, Col } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'

export default function MuseumCreate() {
  const navigate = useNavigate()
  const onFinish = (values) => { console.log('创建博物馆:', values); message.success('博物馆创建成功，租赁入口二维码已生成'); setTimeout(() => navigate('/tenant/museums'), 500) }

  return (
    <div>
      <div className="page-header">
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/tenant/museums')}>返回</Button>
          <Typography.Title level={4} style={{ margin: 0 }}>新建博物馆</Typography.Title>
        </Space>
      </div>
      <Card>
        <Form layout="vertical" onFinish={onFinish} style={{ maxWidth: 640 }}>
          <Row gutter={16}>
            <Col span={16}><Form.Item name="name" label="博物馆名称" rules={[{ required: true, message: '请输入博物馆名称' }]}><Input placeholder="如：省博物馆" /></Form.Item></Col>
            <Col span={8}><Form.Item name="code" label="编码" rules={[{ required: true, message: '请输入唯一编码' }]}><Input placeholder="如：M004" /></Form.Item></Col>
          </Row>
          <Form.Item name="address" label="地址"><Input placeholder="请输入博物馆地址" /></Form.Item>
          <Form.Item name="phone" label="联系电话"><Input placeholder="请输入联系电话" /></Form.Item>
          <Form.Item name="intro" label="简介"><Input.TextArea rows={3} placeholder="请输入博物馆简介（200字以内）" maxLength={200} showCount /></Form.Item>
          <Form.Item style={{ marginTop: 24 }}>
            <Button type="primary" htmlType="submit" size="large">创建博物馆</Button>
            <Button style={{ marginLeft: 12 }} size="large" onClick={() => navigate('/tenant/museums')}>取消</Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}
