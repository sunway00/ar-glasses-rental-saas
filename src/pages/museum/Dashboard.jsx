import React from 'react'
import { Row, Col, Card, Statistic, Table, Tag, Button, Typography, Space, Progress } from 'antd'
import { LaptopOutlined, FileTextOutlined, DollarOutlined, WarningOutlined } from '@ant-design/icons'

const recentOrders = [
  { key: '1', orderNo: 'MG202605220001', visitor: '张三', devices: 2, insurance: '已购', amount: '¥1,200', status: 'renting' },
  { key: '2', orderNo: 'MG202605220002', visitor: '李四', devices: 1, insurance: '未购', amount: '¥700', status: 'completed' },
  { key: '3', orderNo: 'MG202605220003', visitor: '王五', devices: 3, insurance: '已购', amount: '¥1,800', status: 'pending' },
  { key: '4', orderNo: 'MG202605220004', visitor: '赵六', devices: 1, insurance: '已购', amount: '¥600', status: 'renting' },
]

const statusMap = { renting: { label: '租赁中', color: 'blue' }, completed: { label: '已完成', color: 'green' }, pending: { label: '待发放', color: 'orange' }, abnormal: { label: '异常', color: 'red' }, cancelled: { label: '已取消', color: 'default' } }

export default function MuseumDashboard() {
  const columns = [
    { title: '订单编号', dataIndex: 'orderNo', key: 'orderNo' },
    { title: '游客', dataIndex: 'visitor', key: 'visitor' },
    { title: '设备数量', dataIndex: 'devices', key: 'devices' },
    { title: '保险', dataIndex: 'insurance', key: 'insurance', render: (v) => <Tag color={v === '已购' ? 'green' : 'default'}>{v}</Tag> },
    { title: '金额', dataIndex: 'amount', key: 'amount' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color={statusMap[s]?.color}>{statusMap[s]?.label}</Tag> },
  ]

  return (
    <div>
      <div className="page-header"><Typography.Title level={4}>博物馆运营概览</Typography.Title></div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="设备总数" value={80} prefix={<LaptopOutlined />} suffix="台" /></Card></Col>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="今日订单" value={89} prefix={<FileTextOutlined />} suffix="单" /></Card></Col>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="本月收入" value={15200} prefix={<DollarOutlined />} precision={0} suffix="元" /></Card></Col>
        <Col xs={24} sm={12} lg={6}><Card className="stat-card"><Statistic title="待处理异常" value={2} prefix={<WarningOutlined />} suffix="单" valueStyle={{ color: '#ff4d4f' }} /></Card></Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={8}>
          <Card title="设备状态分布">
            <Space vertical style={{ width: '100%' }}>
              <div><Typography.Text>可用</Typography.Text><Progress percent={56} strokeColor="#52c41a" format={() => '45台'} /></div>
              <div><Typography.Text>在租</Typography.Text><Progress percent={44} strokeColor="#1677ff" format={() => '35台'} /></div>
              <div><Typography.Text>维修中</Typography.Text><Progress percent={3} strokeColor="#faad14" format={() => '2台'} /></div>
              <div><Typography.Text>丢失/损坏</Typography.Text><Progress percent={1} strokeColor="#ff4d4f" format={() => '1台'} /></div>
            </Space>
          </Card>
        </Col>
        <Col xs={24} lg={16}>
          <Card title="最近订单" extra={<Button type="link">查看全部</Button>}>
            <Table columns={columns} dataSource={recentOrders} pagination={false} size="middle" />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
