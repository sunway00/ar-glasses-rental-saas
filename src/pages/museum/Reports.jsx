import React from 'react'
import { Row, Col, Card, Statistic, Table, Typography, Tag } from 'antd'
import { DollarOutlined, FileTextOutlined, LaptopOutlined, SafetyOutlined } from '@ant-design/icons'

const dailyRevenue = [
  { key: '1', date: '2026-05-22', rental: '¥2,700', insurance: '¥300', compensation: '¥0', total: '¥3,000', orders: 89 },
  { key: '2', date: '2026-05-21', rental: '¥2,400', insurance: '¥270', compensation: '¥0', total: '¥2,670', orders: 78 },
  { key: '3', date: '2026-05-20', rental: '¥1,800', insurance: '¥210', compensation: '¥500', total: '¥2,510', orders: 65 },
]

const deviceUsage = [
  { key: '1', sn: 'Jove-S1-001', totalRent: 128, totalHours: 512, repairs: 0, turnover: '1.2次/天', status: 'available' },
  { key: '2', sn: 'Jove-S1-004', totalRent: 142, totalHours: 568, repairs: 0, turnover: '1.4次/天', status: 'available' },
  { key: '3', sn: 'Jove-S1-002', totalRent: 105, totalHours: 420, repairs: 1, turnover: '1.0次/天', status: 'renting' },
]

export default function MuseumReports() {
  const revenueColumns = [
    { title: '日期', dataIndex: 'date', key: 'date' },
    { title: '租金收入', dataIndex: 'rental', key: 'rental' },
    { title: '保险收入', dataIndex: 'insurance', key: 'insurance' },
    { title: '赔偿收入', dataIndex: 'compensation', key: 'compensation' },
    { title: '合计', dataIndex: 'total', key: 'total', render: (v) => <Typography.Text strong>{v}</Typography.Text> },
    { title: '订单数', dataIndex: 'orders', key: 'orders', render: (v) => `${v} 单` },
  ]

  const deviceColumns = [
    { title: '设备SN', dataIndex: 'sn', key: 'sn', render: (t) => <Typography.Text code>{t}</Typography.Text> },
    { title: '累计租赁', dataIndex: 'totalRent', key: 'totalRent', render: (v) => `${v} 次` },
    { title: '累计时长', dataIndex: 'totalHours', key: 'totalHours', render: (v) => `${v} 小时` },
    { title: '维修次数', dataIndex: 'repairs', key: 'repairs' },
    { title: '周转率', dataIndex: 'turnover', key: 'turnover' },
    { title: '当前状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color={s === 'available' ? 'green' : 'blue'}>{s === 'available' ? '可用' : '在租'}</Tag> },
  ]

  return (
    <div>
      <div className="page-header">
        <Typography.Title level={4}>数据报表</Typography.Title>
        <Typography.Text type="secondary">博物馆运营数据分析，支持导出Excel/CSV</Typography.Text>
      </div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} sm={6}><Card><Statistic title="本月收入" value={15200} prefix={<DollarOutlined />} suffix="元" /></Card></Col>
        <Col xs={12} sm={6}><Card><Statistic title="本月订单" value={267} prefix={<FileTextOutlined />} suffix="单" /></Card></Col>
        <Col xs={12} sm={6}><Card><Statistic title="设备利用率" value={56} prefix={<LaptopOutlined />} suffix="%" /></Card></Col>
        <Col xs={12} sm={6}><Card><Statistic title="保险购买率" value={72} prefix={<SafetyOutlined />} suffix="%" /></Card></Col>
      </Row>
      <Card title="收入报表" style={{ marginBottom: 16 }}>
        <Table columns={revenueColumns} dataSource={dailyRevenue} pagination={false} size="middle" summary={() => (
          <Table.Summary.Row>
            <Table.Summary.Cell index={0}><strong>合计</strong></Table.Summary.Cell>
            <Table.Summary.Cell index={1}><strong>¥6,900</strong></Table.Summary.Cell>
            <Table.Summary.Cell index={2}><strong>¥780</strong></Table.Summary.Cell>
            <Table.Summary.Cell index={3}><strong>¥500</strong></Table.Summary.Cell>
            <Table.Summary.Cell index={4}><strong>¥8,180</strong></Table.Summary.Cell>
            <Table.Summary.Cell index={5}><strong>232 单</strong></Table.Summary.Cell>
          </Table.Summary.Row>
        )} />
      </Card>
      <Card title="设备利用率分析（TOP）">
        <Table columns={deviceColumns} dataSource={deviceUsage} pagination={false} size="middle" />
      </Card>
    </div>
  )
}
