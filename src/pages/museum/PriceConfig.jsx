import React from 'react'
import { Card, Form, InputNumber, Select, Button, Typography, Space, message, Row, Col, Divider } from 'antd'

const priceSchemes = [
  { label: '平日', value: 'weekday' },
  { label: '周末', value: 'weekend' },
  { label: '节假日', value: 'holiday' },
  { label: '夜间场', value: 'night' },
]

export default function PriceConfig() {
  const [form] = Form.useForm()

  const onFinish = (values) => { console.log('价格配置:', values); message.success('价格策略保存成功') }

  return (
    <div>
      <div className="page-header"><Typography.Title level={4}>价格策略配置</Typography.Title></div>
      <Card>
        <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ rentalPrice: 30, insurancePrice: 10, deposit: 300, maxQty: 5, payTimeout: 15, cancelWindow: 30 }}>
          <Typography.Title level={5}>基础定价 - 平日</Typography.Title>
          <Row gutter={16}>
            <Col span={8}><Form.Item name="rentalPrice" label="租赁单价 (元/次)" rules={[{ required: true }]}><InputNumber min={0} max={999} style={{ width: '100%' }} addonAfter="元/次" /></Form.Item></Col>
            <Col span={8}><Form.Item name="insurancePrice" label="保险费用 (元/台)" rules={[{ required: true }]}><InputNumber min={0} max={999} style={{ width: '100%' }} addonAfter="元/台" /></Form.Item></Col>
            <Col span={8}><Form.Item name="deposit" label="押金金额 (元/台)" rules={[{ required: true }]}><InputNumber min={0} max={9999} style={{ width: '100%' }} addonAfter="元/台" /></Form.Item></Col>
          </Row>
          <Row gutter={16}>
            <Col span={6}><Form.Item name="maxQty" label="最大租赁数量"><InputNumber min={1} max={50} style={{ width: '100%' }} addonAfter="台" /></Form.Item></Col>
            <Col span={6}><Form.Item name="payTimeout" label="支付超时时间"><InputNumber min={1} max={60} style={{ width: '100%' }} addonAfter="分钟" /></Form.Item></Col>
            <Col span={6}><Form.Item name="cancelWindow" label="可取消时间窗口"><InputNumber min={0} max={120} style={{ width: '100%' }} addonAfter="分钟" /></Form.Item></Col>
            <Col span={6}><Form.Item name="scheme" label="当前方案"><Select options={priceSchemes} /></Form.Item></Col>
          </Row>
          <Divider />
          <div style={{ padding: 16, background: '#f0f5ff', borderRadius: 8, marginBottom: 16 }}>
            <Typography.Title level={5} style={{ marginTop: 0 }}>费用计算示例</Typography.Title>
            <Typography.Text>租赁 2 台眼镜（含保险）：({Form.useWatch('rentalPrice', form) || 30} 租金 + {Form.useWatch('insurancePrice', form) || 10} 保险 + {Form.useWatch('deposit', form) || 300} 押金) × 2 = <strong>¥{((Form.useWatch('rentalPrice', form) || 30) + (Form.useWatch('insurancePrice', form) || 10) + (Form.useWatch('deposit', form) || 300)) * 2}</strong></Typography.Text>
          </div>
          <Form.Item><Button type="primary" htmlType="submit" size="large">保存配置</Button></Form.Item>
        </Form>
      </Card>
    </div>
  )
}
