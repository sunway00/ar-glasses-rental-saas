import React from 'react'
import { Card, Form, Input, Button, Upload, Typography, Space, message, Row, Col, DatePicker } from 'antd'
import { PlusOutlined } from '@ant-design/icons'

const { RangePicker } = DatePicker

export default function MuseumInfoEdit() {
  const [form] = Form.useForm()
  const onFinish = (values) => { message.success('博物馆信息保存成功，租赁页将实时更新') }

  return (
    <div>
      <div className="page-header">
        <Typography.Title level={4}>博物馆信息维护</Typography.Title>
        <Typography.Text type="secondary">配置信息将实时展示在游客租赁首页</Typography.Text>
      </div>
      <Card>
        <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ name: '省博物馆', intro: '国家一级博物馆，馆藏文物超过18万件', phone: '010-12345678' }}>
          <Row gutter={16}>
            <Col span={12}><Form.Item name="name" label="博物馆名称" rules={[{ required: true }]}><Input placeholder="博物馆官方名称" /></Form.Item></Col>
            <Col span={12}><Form.Item name="phone" label="联系电话"><Input placeholder="博物馆服务电话" /></Form.Item></Col>
          </Row>
          <Form.Item name="coverImage" label="博物馆封面图">
            <Upload listType="picture-card" maxCount={1}><div><PlusOutlined /><div style={{ marginTop: 8 }}>上传封面</div></div></Upload>
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>建议尺寸：750×400px</Typography.Text>
          </Form.Item>
          <Form.Item name="intro" label="博物馆简介"><Input.TextArea rows={2} maxLength={200} showCount placeholder="简短介绍，展示在租赁页" /></Form.Item>
          <Form.Item name="detail" label="博物馆详情"><Input.TextArea rows={4} placeholder="详细信息，可含开放时间、交通指引等" /></Form.Item>
          <Typography.Title level={5} style={{ marginTop: 16 }}>公告信息</Typography.Title>
          <Form.Item name="notice" label="公告内容"><Input.TextArea rows={2} placeholder="如：临时闭馆通知、活动预告等" /></Form.Item>
          <Form.Item name="noticeTime" label="公告生效时间"><RangePicker showTime style={{ width: '100%' }} placeholder={['开始时间', '结束时间']} /></Form.Item>
          <Form.Item style={{ marginTop: 24 }}><Button type="primary" htmlType="submit" size="large">保存博物馆信息</Button></Form.Item>
        </Form>
      </Card>
    </div>
  )
}
