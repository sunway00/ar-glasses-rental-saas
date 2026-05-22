import React, { useState } from 'react'
import { Card, Table, Tag, Typography, Space, Input, Select, Button, Modal, Descriptions, Tabs } from 'antd'
import { SearchOutlined } from '@ant-design/icons'

const orders = [
  { key: '1', orderNo: 'MG202605220001', visitor: '张三', quantity: 2, insurance: true, total: '¥1,200', refund: '¥600', status: 'renting', created: '2026-05-22 09:30' },
  { key: '2', orderNo: 'MG202605220002', visitor: '李四', quantity: 1, insurance: false, total: '¥700', refund: '¥300', status: 'completed', created: '2026-05-22 10:15' },
  { key: '3', orderNo: 'MG202605220003', visitor: '王五', quantity: 3, insurance: true, total: '¥1,800', refund: '¥0', status: 'pending', created: '2026-05-22 11:00' },
  { key: '4', orderNo: 'MG202605220004', visitor: '赵六', quantity: 1, insurance: true, total: '¥600', refund: '¥0', status: 'renting', created: '2026-05-22 12:05' },
  { key: '5', orderNo: 'MG202605210005', visitor: '钱七', quantity: 2, insurance: false, total: '¥1,400', refund: '¥600', status: 'abnormal', created: '2026-05-21 14:20' },
  { key: '6', orderNo: 'MG202605200006', visitor: '孙八', quantity: 1, insurance: true, total: '¥600', refund: '¥360', status: 'cancelled', created: '2026-05-20 16:00' },
]

const statusMap = {
  pending: { label: '待发放', color: 'orange' },
  renting: { label: '租赁中', color: 'blue' },
  completed: { label: '已完成', color: 'green' },
  abnormal: { label: '异常', color: 'red' },
  cancelled: { label: '已取消', color: 'default' },
}

export default function OrderManage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)

  const filteredOrders = orders.filter(o => {
    if (search && !o.orderNo.includes(search) && !o.visitor.includes(search)) return false
    if (statusFilter && o.status !== statusFilter) return false
    return true
  })

  const columns = [
    { title: '订单编号', dataIndex: 'orderNo', key: 'orderNo', render: (t) => <Typography.Text code>{t}</Typography.Text> },
    { title: '游客', dataIndex: 'visitor', key: 'visitor' },
    { title: '设备数', dataIndex: 'quantity', key: 'quantity', render: (v) => `${v}台` },
    { title: '保险', dataIndex: 'insurance', key: 'insurance', render: (v) => <Tag color={v ? 'green' : 'default'}>{v ? '已购' : '未购'}</Tag> },
    { title: '总金额', dataIndex: 'total', key: 'total' },
    { title: '退款', dataIndex: 'refund', key: 'refund' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color={statusMap[s]?.color}>{statusMap[s]?.label}</Tag> },
    { title: '时间', dataIndex: 'created', key: 'created' },
    { title: '操作', key: 'action', render: (_, record) => (
        <Button type="link" size="small" onClick={() => { setSelectedOrder(record); setDetailOpen(true); }}>详情</Button>
      ),
    },
  ]

  return (
    <div>
      <div className="page-header"><Typography.Title level={4}>订单管理</Typography.Title></div>
      <Card>
        <Tabs defaultActiveKey="all" items={[
          { key: 'all', label: '全部', children: null },
          { key: 'pending', label: '待发放', children: null },
          { key: 'renting', label: '租赁中', children: null },
          { key: 'completed', label: '已完成', children: null },
          { key: 'abnormal', label: '异常订单', children: null },
        ]} onChange={(k) => setStatusFilter(k === 'all' ? null : k)} />
        <div className="filter-bar">
          <Input placeholder="搜索订单号/游客" prefix={<SearchOutlined />} value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: 260 }} allowClear />
        </div>
        <Table columns={columns} dataSource={filteredOrders} pagination={{ pageSize: 10, showTotal: (t) => `共 ${t} 条` }} />
      </Card>
      <Modal title={`订单详情 - ${selectedOrder?.orderNo || ''}`} open={detailOpen} onCancel={() => setDetailOpen(false)} footer={<Button onClick={() => setDetailOpen(false)}>关闭</Button>} width={640}>
        {selectedOrder && (
          <Descriptions column={2} bordered size="small">
            <Descriptions.Item label="订单编号">{selectedOrder.orderNo}</Descriptions.Item>
            <Descriptions.Item label="游客">{selectedOrder.visitor}</Descriptions.Item>
            <Descriptions.Item label="设备数量">{selectedOrder.quantity}台</Descriptions.Item>
            <Descriptions.Item label="保险">{selectedOrder.insurance ? '已购买' : '未购买'}</Descriptions.Item>
            <Descriptions.Item label="总金额">{selectedOrder.total}</Descriptions.Item>
            <Descriptions.Item label="退款金额">{selectedOrder.refund}</Descriptions.Item>
            <Descriptions.Item label="订单状态"><Tag color={statusMap[selectedOrder.status]?.color}>{statusMap[selectedOrder.status]?.label}</Tag></Descriptions.Item>
            <Descriptions.Item label="下单时间">{selectedOrder.created}</Descriptions.Item>
            <Descriptions.Item label="支付方式" span={2}>微信支付 · 商户号 1234567890 · 交易号 WX202605220001</Descriptions.Item>
            <Descriptions.Item label="关联设备" span={2}>Jove-S1-001, Jove-S1-002</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  )
}
