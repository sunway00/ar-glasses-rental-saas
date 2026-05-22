import React from 'react'
import { Card, Descriptions, Table, Tag, Typography, Alert, Button } from 'antd'
import { DollarOutlined } from '@ant-design/icons'

const bills = [
  { key: '1', period: '2026-05-01 ~ 2026-05-31', plan: '旗舰版', base: '¥9,999', extra: '¥0', total: '¥9,999', status: '已支付', paid: '2026-05-01' },
  { key: '2', period: '2026-04-01 ~ 2026-04-30', plan: '旗舰版', base: '¥9,999', extra: '¥500', total: '¥10,499', status: '已支付', paid: '2026-04-01' },
  { key: '3', period: '2026-03-01 ~ 2026-03-31', plan: '标准版', base: '¥3,999', extra: '¥0', total: '¥3,999', status: '已支付', paid: '2026-03-01' },
]

const columns = [
  { title: '计费周期', dataIndex: 'period', key: 'period' },
  { title: '套餐', dataIndex: 'plan', key: 'plan', render: (v) => <Tag color="purple">{v}</Tag> },
  { title: '套餐费', dataIndex: 'base', key: 'base' },
  { title: '超额费用', dataIndex: 'extra', key: 'extra' },
  { title: '合计', dataIndex: 'total', key: 'total', render: (v) => <Typography.Text strong>{v}</Typography.Text> },
  { title: '状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color="green">{s}</Tag> },
  { title: '支付时间', dataIndex: 'paid', key: 'paid' },
]

export default function Billing() {
  return (
    <div>
      <div className="page-header"><Typography.Title level={4}>计费账单</Typography.Title></div>
      <Alert title="当前套餐到期日期：2026-12-31，剩余 223 天" type="info" showIcon style={{ marginBottom: 16 }} action={<Button size="small" type="primary">立即续费</Button>} />
      <Card title="套餐使用情况" style={{ marginBottom: 16 }}>
        <Descriptions column={4} bordered size="small">
          <Descriptions.Item label="当前套餐"><Tag color="purple">旗舰版</Tag></Descriptions.Item>
          <Descriptions.Item label="博物馆数">3 / 20</Descriptions.Item>
          <Descriptions.Item label="设备数">150 / 1000</Descriptions.Item>
          <Descriptions.Item label="存储空间">12GB / 100GB</Descriptions.Item>
          <Descriptions.Item label="员工账号">15 / 100</Descriptions.Item>
          <Descriptions.Item label="月费"><DollarOutlined /> ¥9,999</Descriptions.Item>
          <Descriptions.Item label="本月超额">¥0</Descriptions.Item>
          <Descriptions.Item label="下期应收">¥9,999</Descriptions.Item>
        </Descriptions>
      </Card>
      <Card title="历史账单"><Table columns={columns} dataSource={bills} pagination={false} /></Card>
    </div>
  )
}
