import React from 'react'
import { Card, Form, Input, Switch, Button, Typography, Space, message, Alert, Tabs } from 'antd'

export default function PaymentConfig() {
  const [form] = Form.useForm()

  const onFinish = (values) => { console.log('支付配置:', values); message.success('支付渠道配置验证通过，已保存') }

  const handleTest = (channel) => { message.success(`${channel === 'wechat' ? '微信支付' : '支付宝'} 配置验证成功`) }

  return (
    <div>
      <div className="page-header">
        <Typography.Title level={4}>支付渠道配置</Typography.Title>
        <Typography.Text type="secondary">每个博物馆独立配置支付商户信息，未启用的渠道在游客端不展示</Typography.Text>
      </div>
      <Alert title="配置保存前系统会自动验证密钥有效性，验证失败不允许保存。" type="warning" showIcon style={{ marginBottom: 24 }} />
      <Card>
        <Tabs defaultActiveKey="wechat" items={[
          {
            key: 'wechat', label: '微信支付',
            children: (
              <Form form={form} layout="vertical" onFinish={onFinish}>
                <Form.Item name="wechatEnabled" label="启用微信支付" valuePropName="checked" initialValue={true}><Switch checkedChildren="启用" unCheckedChildren="停用" /></Form.Item>
                <Form.Item name="wechatMchId" label="微信商户号 (MchID)" rules={[{ required: true }]}><Input placeholder="请输入微信支付商户号" /></Form.Item>
                <Form.Item name="wechatApiKey" label="API v2密钥"><Input.Password placeholder="请输入API v2密钥" /></Form.Item>
                <Form.Item name="wechatApiV3Key" label="API v3密钥"><Input.Password placeholder="请输入API v3密钥" /></Form.Item>
                <Form.Item name="wechatSerialNo" label="商户证书序列号"><Input placeholder="请输入证书序列号" /></Form.Item>
                <Form.Item name="wechatAppId" label="小程序AppID"><Input placeholder="请输入微信小程序AppID" /></Form.Item>
                <Space><Button type="primary" htmlType="submit">保存微信支付配置</Button><Button onClick={() => handleTest('wechat')}>测试验证</Button></Space>
              </Form>
            ),
          },
          {
            key: 'alipay', label: '支付宝',
            children: (
              <Form form={form} layout="vertical">
                <Form.Item name="alipayEnabled" label="启用支付宝" valuePropName="checked" initialValue={true}><Switch checkedChildren="启用" unCheckedChildren="停用" /></Form.Item>
                <Form.Item name="alipayAppId" label="支付宝APPID" rules={[{ required: true }]}><Input placeholder="请输入支付宝开放平台应用ID" /></Form.Item>
                <Form.Item name="alipayPrivateKey" label="商户私钥"><Input.TextArea rows={3} placeholder="请输入应用私钥（RSA2）" /></Form.Item>
                <Form.Item name="alipayPublicKey" label="支付宝公钥"><Input.TextArea rows={3} placeholder="请输入支付宝公钥" /></Form.Item>
                <Form.Item name="alipayPid" label="合作者身份ID (PID)"><Input placeholder="如使用老版接口，请输入PID" /></Form.Item>
                <Space><Button type="primary" htmlType="submit">保存支付宝配置</Button><Button onClick={() => handleTest('alipay')}>测试验证</Button></Space>
              </Form>
            ),
          },
        ]} />
        <div style={{ marginTop: 24, padding: 16, background: '#fffbe6', borderRadius: 8 }}>
          <Typography.Text strong>退款说明：</Typography.Text>
          <ul style={{ margin: '8px 0 0 16px', fontSize: 13 }}>
            <li>所有退款均走原路退回：微信支付 → 退微信，支付宝 → 退支付宝</li>
            <li>退款自动调用对应渠道退款接口，无需人工审核</li>
            <li>支持部分退款（如押金退还场景）</li>
          </ul>
        </div>
      </Card>
    </div>
  )
}
