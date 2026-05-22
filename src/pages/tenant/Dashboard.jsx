import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Row, Col, Card, Statistic, Table, Tag, Button, Typography, Space } from 'antd'
import { BankOutlined, LaptopOutlined, FileTextOutlined, DollarOutlined, PlusOutlined, ArrowUpOutlined } from '@ant-design/icons'

const museumCompare = [
  { key: '1', name: '省博物馆', renting: 35, available: 45, revenue: '¥15.2K', orders: 89, devices: 80 },
  { key: '2', name: '市博物馆分馆', renting: 12, available: 28, revenue: '¥8.5K', orders: 56, devices: 40 },
  { key: '3', name: '科技馆', renting: 8, available: 22, revenue: '¥8.3K', orders: 34, devices: 30 },
]

export default function TenantDashboard() {
  const navigate = useNavigate()

  const columns = [
    { title: '博物馆', dataIndex: 'name', key: 'name', render: (text, record) => <a onClick={() => navigate(`/museum/${record.key}01`)}>{text}</a> },
    { title: '在租', dataIndex: 'renting', key: 'renting', render: (v) => <Tag color="blue">{v} 台</Tag> },
    { title: '可用', dataIndex: 'available', key: 'available', render: (v) => <Tag color="green">{v} 台</Tag> },
    { title: '设备总数', dataIndex: 'devices', key: 'devices' },
    { title: '今日订单', dataIndex: 'orders', key: 'orders', sorter: (a, b) => a.orders - b.orders },
    { title: '本月收入', dataIndex: 'revenue', key: 'revenue' },
    { title: '操作', key: 'action', render: (_, record) => <Button type="link" size="small" onClick={() => navigate(`/museum/${record.key}01`)}>进入管理</Button> },
  ]

  return (
    <div>
      <div className="page-header">
        <Typography.Title level={4}>租户控制台</Typography.Title>
        <Typography.Text type="secondary">某文化集团 · 旗舰版套餐</Typography.Text>
      </div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="旗下博物馆" value={3} prefix={<BankOutlined />} suffix="馆" /></Card></Col>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="总设备数" value={150} prefix={<LaptopOutlined />} suffix="台" /></Card></Col>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="今日订单" value={89} prefix={<FileTextOutlined />} suffix={<span style={{ fontSize: 14, color: '#52c41a' }}><ArrowUpOutlined /> 12%</span>} /></Card></Col>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="本月收入" value={32000} prefix={<DollarOutlined />} precision={0} suffix="元" /></Card></Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="各博物馆运营对比" extra={<a onClick={() => navigate('/tenant/museums')}>管理博物馆</a>}>
            <Table columns={columns} dataSource={museumCompare} pagination={false} size="middle" />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="快速操作">
            <Space vertical style={{ width: '100%' }}>
              <Button type="primary" block icon={<PlusOutlined />} onClick={() => navigate('/tenant/museums/create')}>新建博物馆</Button>
              <Button block onClick={() => navigate('/tenant/staff')}>管理员工账号</Button>
              <Button block onClick={() => navigate('/tenant/billing')}>查看计费账单</Button>
              <Button block onClick={() => navigate('/tenant/copy-config')}>配置跨馆复制</Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
