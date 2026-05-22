import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, Descriptions, Tag, Button, Space, Typography, Table, Row, Col, Statistic, Modal, message } from 'antd'
import { ArrowLeftOutlined, ExclamationCircleOutlined } from '@ant-design/icons'

const museumColumns = [
  { title: '博物馆名称', dataIndex: 'name', key: 'name' },
  { title: '编码', dataIndex: 'code', key: 'code' },
  { title: '状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color={s === 'active' ? 'green' : 'orange'}>{s === 'active' ? '运营中' : '已暂停'}</Tag> },
  { title: '设备数', dataIndex: 'devices', key: 'devices' },
  { title: '本月订单', dataIndex: 'orders', key: 'orders' },
  { title: '本月收入', dataIndex: 'revenue', key: 'revenue' },
]

const museums = [
  { key: '1', name: '省博物馆', code: 'M001', status: 'active', devices: 50, orders: 620, revenue: '¥7.8万' },
  { key: '2', name: '市博物馆分馆', code: 'M002', status: 'active', devices: 45, orders: 380, revenue: '¥4.8万' },
  { key: '3', name: '科技馆', code: 'M003', status: 'active', devices: 55, orders: 230, revenue: '¥2.6万' },
]

const historyColumns = [
  { title: '时间', dataIndex: 'time', key: 'time' },
  { title: '操作', dataIndex: 'action', key: 'action' },
  { title: '详情', dataIndex: 'detail', key: 'detail' },
  { title: '操作人', dataIndex: 'operator', key: 'operator' },
]

const histories = [
  { key: '1', time: '2026-05-20 14:30', action: '套餐变更', detail: '标准版 → 旗舰版', operator: '平台管理员' },
  { key: '2', time: '2026-05-15 09:00', action: '续费成功', detail: '旗舰版年费续费 ¥95,990', operator: '系统自动' },
  { key: '3', time: '2026-04-20 16:00', action: '创建博物馆', detail: '新增"科技馆"', operator: '张伟' },
]

export default function TenantDetail() {
  const navigate = useNavigate()
  const { id } = useParams()

  const handlePlanChange = () => {
    Modal.confirm({ title: '变更套餐方案？', icon: <ExclamationCircleOutlined />, content: '套餐变更将立即生效，按剩余天数计算差价。', onOk: () => message.success('套餐变更成功') })
  }
  const handleRenew = () => { message.success('续费成功，有效期延长至 2027-05-22') }

  return (
    <div>
      <div className="page-header">
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/platform/tenants')}>返回列表</Button>
          <Typography.Title level={4} style={{ margin: 0 }}>租户详情 · 某文化集团</Typography.Title>
          <Tag color="green">正式</Tag>
        </Space>
      </div>
      <Card title="基本信息" style={{ marginBottom: 16 }} extra={<Space><Button onClick={handlePlanChange}>变更套餐</Button><Button type="primary" onClick={handleRenew}>续费</Button></Space>}>
        <Descriptions column={3} bordered size="small">
          <Descriptions.Item label="企业名称">某文化集团</Descriptions.Item>
          <Descriptions.Item label="统一社会信用代码">91110000MA12345678</Descriptions.Item>
          <Descriptions.Item label="当前套餐"><Tag color="purple">旗舰版</Tag></Descriptions.Item>
          <Descriptions.Item label="联系人">张伟</Descriptions.Item>
          <Descriptions.Item label="手机号">13800001111</Descriptions.Item>
          <Descriptions.Item label="邮箱">zhangwei@example.com</Descriptions.Item>
          <Descriptions.Item label="套餐到期">2026-12-31</Descriptions.Item>
          <Descriptions.Item label="入驻日期">2025-03-15</Descriptions.Item>
          <Descriptions.Item label="博物馆数">3 / 20</Descriptions.Item>
          <Descriptions.Item label="设备数">150 / 1000</Descriptions.Item>
          <Descriptions.Item label="存储空间">12GB / 100GB</Descriptions.Item>
          <Descriptions.Item label="员工账号">15 / 100</Descriptions.Item>
        </Descriptions>
      </Card>
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={6}><Card><Statistic title="本月订单" value={1230} /></Card></Col>
        <Col xs={12} sm={6}><Card><Statistic title="本月收入" value={152000} prefix="¥" /></Card></Col>
        <Col xs={12} sm={6}><Card><Statistic title="在租设备" value={42} suffix="台" /></Card></Col>
        <Col xs={12} sm={6}><Card><Statistic title="异常订单" value={3} suffix="单" valueStyle={{ color: '#ff4d4f' }} /></Card></Col>
      </Row>
      <Card title="旗下博物馆" style={{ marginBottom: 16 }}><Table columns={museumColumns} dataSource={museums} pagination={false} size="middle" /></Card>
      <Card title="操作历史"><Table columns={historyColumns} dataSource={histories} pagination={false} size="small" /></Card>
    </div>
  )
}
