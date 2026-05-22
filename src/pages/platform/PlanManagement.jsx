import React from 'react'
import { Card, Table, Button, Tag, Typography, Space } from 'antd'
import { PlusOutlined, EditOutlined } from '@ant-design/icons'

const mockPlans = [
  { key: '1', name: '基础版', museums: 1, devices: 50, storage: '5GB', staff: 5, monthly: '¥999', yearly: '¥9,590', features: '单馆报表、支付独立配置', status: 'active', tenants: 3 },
  { key: '2', name: '标准版', museums: 5, devices: 200, storage: '20GB', staff: 20, monthly: '¥3,999', yearly: '¥38,390', features: '租户级跨馆报表、品牌自定义、设备跨馆调拨', status: 'active', tenants: 5 },
  { key: '3', name: '旗舰版', museums: 20, devices: 1000, storage: '100GB', staff: 100, monthly: '¥9,999', yearly: '¥95,990', features: '配置跨馆复制、API开放、专属客服', status: 'active', tenants: 4 },
]

export default function PlanManagement() {
  const columns = [
    { title: '套餐名称', dataIndex: 'name', key: 'name', render: (text) => <Typography.Text strong>{text}</Typography.Text> },
    { title: '博物馆上限', dataIndex: 'museums', key: 'museums', render: (v) => `${v} 馆` },
    { title: '设备上限', dataIndex: 'devices', key: 'devices', render: (v) => `${v} 台` },
    { title: '存储空间', dataIndex: 'storage', key: 'storage' },
    { title: '员工账号', dataIndex: 'staff', key: 'staff', render: (v) => `${v} 个` },
    { title: '月费', dataIndex: 'monthly', key: 'monthly', render: (v) => <Tag color="blue">{v}</Tag> },
    { title: '年费', dataIndex: 'yearly', key: 'yearly', render: (v) => <Tag color="green">{v}</Tag> },
    { title: '特色功能', dataIndex: 'features', key: 'features', ellipsis: true },
    { title: '订阅租户', dataIndex: 'tenants', key: 'tenants', render: (v) => `${v} 个` },
    { title: '操作', key: 'action', render: () => <Button type="link" icon={<EditOutlined />} size="small">编辑</Button> },
  ]

  return (
    <div>
      <div className="table-operations">
        <Typography.Title level={4} style={{ margin: 0 }}>套餐方案管理</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />}>新增套餐</Button>
      </div>
      <Card>
        <Table columns={columns} dataSource={mockPlans} pagination={false} />
        <div style={{ marginTop: 24 }}>
          <Typography.Title level={5}>超额计费规则</Typography.Title>
          <Card size="small" style={{ background: '#fafafa' }}>
            <Space vertical size="small">
              <Typography.Text>• 博物馆数量超额：<Tag>¥500/馆/月</Tag></Typography.Text>
              <Typography.Text>• 设备数量超额：<Tag>¥10/台/月</Tag></Typography.Text>
              <Typography.Text>• 存储空间超额：<Tag>¥50/GB/月</Tag></Typography.Text>
            </Space>
          </Card>
        </div>
        <div style={{ marginTop: 24 }}>
          <Typography.Title level={5}>计费周期规则</Typography.Title>
          <Card size="small" style={{ background: '#fafafa' }}>
            <Space vertical size="small">
              <Typography.Text>• 试用期：14天免费试用，试用期满自动切换至选定套餐</Typography.Text>
              <Typography.Text>• 到期前7天/3天/1天三次续费提醒</Typography.Text>
              <Typography.Text>• 逾期7天宽限期（服务正常），第8天自动暂停</Typography.Text>
              <Typography.Text>• 停用后数据保留90天，逾期未续费将清除数据</Typography.Text>
            </Space>
          </Card>
        </div>
      </Card>
    </div>
  )
}
