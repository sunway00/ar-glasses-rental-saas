import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Row, Col, Card, Statistic, Table, Tag, Space, Typography } from 'antd'
import { TeamOutlined, BankOutlined, LaptopOutlined, DollarOutlined, ArrowUpOutlined, WarningOutlined } from '@ant-design/icons'

const topTenants = [
  { key: '1', name: '某文化集团', orders: 1230, revenue: '¥15.2万', museums: 3, devices: 150, status: 'active' },
  { key: '2', name: '某旅游局', orders: 856, revenue: '¥10.8万', museums: 2, devices: 88, status: 'active' },
  { key: '3', name: '某景区运营商', orders: 642, revenue: '¥8.1万', museums: 1, devices: 45, status: 'active' },
  { key: '4', name: '某展览集团', orders: 520, revenue: '¥6.5万', museums: 2, devices: 60, status: 'trial' },
  { key: '5', name: '某文旅公司', orders: 410, revenue: '¥5.2万', museums: 1, devices: 30, status: 'active' },
]

export default function PlatformDashboard() {
  const navigate = useNavigate()

  const columns = [
    { title: '租户名称', dataIndex: 'name', key: 'name', render: (text, record) => <a onClick={() => navigate(`/platform/tenants/${record.key}`)}>{text}</a> },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color={s === 'active' ? 'green' : s === 'trial' ? 'blue' : 'default'}>{s === 'active' ? '正式' : s === 'trial' ? '试用' : '暂停'}</Tag> },
    { title: '旗下博物馆', dataIndex: 'museums', key: 'museums', render: (v) => `${v} 馆` },
    { title: '设备数', dataIndex: 'devices', key: 'devices', render: (v) => `${v} 台` },
    { title: '本月订单', dataIndex: 'orders', key: 'orders', sorter: (a, b) => a.orders - b.orders },
    { title: '本月收入', dataIndex: 'revenue', key: 'revenue' },
  ]

  return (
    <div>
      <div className="page-header">
        <Typography.Title level={4}>SaaS平台运营概览</Typography.Title>
        <Typography.Text type="secondary">实时监控全平台运营健康度</Typography.Text>
      </div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="活跃租户" value={12} prefix={<TeamOutlined />} suffix={<span style={{ fontSize: 14, color: '#52c41a' }}><ArrowUpOutlined /> 20%</span>} /></Card></Col>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="总博物馆" value={28} prefix={<BankOutlined />} suffix={<span style={{ fontSize: 14, color: '#52c41a' }}><ArrowUpOutlined /> 12%</span>} /></Card></Col>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="总设备数" value={1240} prefix={<LaptopOutlined />} suffix="台" /></Card></Col>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="本月收入" value={895000} prefix={<DollarOutlined />} precision={0} suffix="元" /></Card></Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="各租户运营对比（TOP10）" extra={<a onClick={() => navigate('/platform/tenants')}>查看全部</a>}>
            <Table columns={columns} dataSource={topTenants} pagination={false} size="middle" />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="待处理事项">
            <Space vertical size="middle" style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                <WarningOutlined style={{ color: '#faad14', fontSize: 18 }} />
                <div><div style={{ fontWeight: 500 }}>到期续费提醒</div><Typography.Text type="secondary" style={{ fontSize: 12 }}>3个租户即将到期</Typography.Text></div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                <WarningOutlined style={{ color: '#1677ff', fontSize: 18 }} />
                <div><div style={{ fontWeight: 500 }}>新入驻申请</div><Typography.Text type="secondary" style={{ fontSize: 12 }}>1个客户等待审核</Typography.Text></div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0' }}>
                <WarningOutlined style={{ color: '#ff4d4f', fontSize: 18 }} />
                <div><div style={{ fontWeight: 500 }}>异常告警</div><Typography.Text type="secondary" style={{ fontSize: 12 }}>5条设备异常待处理</Typography.Text></div>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
