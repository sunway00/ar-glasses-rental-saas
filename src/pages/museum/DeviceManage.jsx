import React, { useState } from 'react'
import { Card, Table, Button, Tag, Typography, Space, Input, Select, Modal, Form, message } from 'antd'
import { PlusOutlined, QrcodeOutlined, BarcodeOutlined, SearchOutlined } from '@ant-design/icons'

const devices = [
  { key: '1', sn: 'Jove-S1-001', model: 'Jove S1', status: 'available', lastRental: '2026-05-20', totalRent: 128, repairs: 0 },
  { key: '2', sn: 'Jove-S1-002', model: 'Jove S1', status: 'renting', lastRental: '2026-05-22', totalRent: 105, repairs: 1 },
  { key: '3', sn: 'Jove-S1-003', model: 'Jove S1', status: 'repairing', lastRental: '2026-05-15', totalRent: 89, repairs: 2 },
  { key: '4', sn: 'Jove-S1-004', model: 'Jove S1', status: 'available', lastRental: '2026-05-21', totalRent: 142, repairs: 0 },
  { key: '5', sn: 'Jove-S1-005', model: 'Jove S1', status: 'lost', lastRental: '2026-04-30', totalRent: 45, repairs: 0 },
  { key: '6', sn: 'Jove-S1-006', model: 'Jove S1', status: 'renting', lastRental: '2026-05-22', totalRent: 112, repairs: 1 },
]

const statusMap = {
  available: { label: '可用', color: 'green' },
  renting: { label: '在租', color: 'blue' },
  repairing: { label: '维修中', color: 'orange' },
  lost: { label: '已丢失', color: 'red' },
  damaged: { label: '已损坏', color: 'red' },
  scrapped: { label: '已报废', color: 'default' },
}

export default function DeviceManage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState(null)
  const [open, setOpen] = useState(false)

  const filteredDevices = devices.filter(d => {
    if (search && !d.sn.includes(search)) return false
    if (statusFilter && d.status !== statusFilter) return false
    return true
  })

  const columns = [
    { title: '设备SN', dataIndex: 'sn', key: 'sn', render: (t) => <Space><BarcodeOutlined /><Typography.Text code>{t}</Typography.Text></Space> },
    { title: '型号', dataIndex: 'model', key: 'model' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color={statusMap[s]?.color}>{statusMap[s]?.label}</Tag> },
    { title: '最近租赁', dataIndex: 'lastRental', key: 'lastRental' },
    { title: '累计租赁', dataIndex: 'totalRent', key: 'totalRent', render: (v) => `${v} 次` },
    { title: '维修次数', dataIndex: 'repairs', key: 'repairs', render: (v) => v > 0 ? <Tag color="orange">{v}次</Tag> : <span style={{ color: '#52c41a' }}>0次</span> },
    { title: '操作', key: 'action', render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<QrcodeOutlined />}>二维码</Button>
          {record.status === 'available' && <Button type="link" size="small">标记维修</Button>}
          {record.status === 'repairing' && <Button type="link" size="small">重新上架</Button>}
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div className="table-operations">
        <Typography.Title level={4} style={{ margin: 0 }}>设备资产管理</Typography.Title>
        <Space>
          <Button onClick={() => message.info('批量导入功能将在 V1.1 上线')}>批量导入设备</Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>录入新设备</Button>
        </Space>
      </div>
      <Card>
        <div className="filter-bar">
          <Input placeholder="搜索设备SN" prefix={<SearchOutlined />} value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: 240 }} allowClear />
          <Select placeholder="状态筛选" value={statusFilter} onChange={setStatusFilter} allowClear style={{ width: 140 }} options={Object.entries(statusMap).map(([k, v]) => ({ label: v.label, value: k }))} />
        </div>
        <Table columns={columns} dataSource={filteredDevices} pagination={{ pageSize: 10 }} />
      </Card>
      <Modal title="录入新设备" open={open} onOk={() => { setOpen(false); message.success('设备录入成功，二维码已生成') }} onCancel={() => setOpen(false)}>
        <Form layout="vertical">
          <Form.Item name="sn" label="设备SN编码" rules={[{ required: true }]}><Input placeholder="如：Jove-S1-007" /></Form.Item>
          <Form.Item name="model" label="设备型号" rules={[{ required: true }]}><Select options={[{ label: 'Jove S1', value: 'Jove S1' }, { label: 'Jove S2', value: 'Jove S2' }]} /></Form.Item>
          <Form.Item name="supplier" label="供应商"><Input placeholder="请输入供应商名称" /></Form.Item>
          <Form.Item name="purchaseDate" label="采购日期"><Input placeholder="如：2026-05-22" /></Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
