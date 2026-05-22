import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Table, Tag, Space, Button, Input, Select, Typography, Card, Modal, message } from 'antd'
import { PlusOutlined, SearchOutlined, ExclamationCircleOutlined } from '@ant-design/icons'

const mockData = [
  { key: '1', name: '某文化集团', contact: '张伟', phone: '13800001111', status: 'active', plan: '旗舰版', museums: 3, devices: 150, orders: 1230, revenue: '¥15.2万', created: '2025-03-15' },
  { key: '2', name: '某旅游局', contact: '李娜', phone: '13800002222', status: 'active', plan: '标准版', museums: 2, devices: 88, orders: 856, revenue: '¥10.8万', created: '2025-04-20' },
  { key: '3', name: '某景区运营商', contact: '王强', phone: '13800003333', status: 'active', plan: '标准版', museums: 1, devices: 45, orders: 642, revenue: '¥8.1万', created: '2025-05-10' },
  { key: '4', name: '某展览集团', contact: '赵敏', phone: '13800004444', status: 'trial', plan: '基础版', museums: 2, devices: 60, orders: 520, revenue: '¥6.5万', created: '2025-06-01' },
  { key: '5', name: '某文旅公司', contact: '陈龙', phone: '13800005555', status: 'suspended', plan: '基础版', museums: 1, devices: 30, orders: 0, revenue: '¥0', created: '2025-02-28' },
]

const statusMap = { active: { label: '正式', color: 'green' }, trial: { label: '试用', color: 'blue' }, suspended: { label: '暂停', color: 'orange' }, cancelled: { label: '已注销', color: 'default' } }

export default function TenantList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState(null)

  const filteredData = mockData.filter(item => {
    if (search && !item.name.includes(search) && !item.contact.includes(search)) return false
    if (statusFilter && item.status !== statusFilter) return false
    return true
  })

  const handleStatusChange = (record, newStatus) => {
    Modal.confirm({
      title: `确认${newStatus === 'suspended' ? '暂停' : '恢复'}租户"${record.name}"？`,
      icon: <ExclamationCircleOutlined />,
      content: newStatus === 'suspended' ? '暂停后该租户下所有博物馆服务将不可用。' : '恢复后该租户下服务将恢复正常。',
      onOk: () => message.success(`租户已${newStatus === 'suspended' ? '暂停' : '恢复'}`),
    })
  }

  const columns = [
    { title: '企业名称', dataIndex: 'name', key: 'name', render: (text, record) => <a onClick={() => navigate(`/platform/tenants/${record.key}`)}>{text}</a> },
    { title: '联系人', dataIndex: 'contact', key: 'contact' },
    { title: '手机号', dataIndex: 'phone', key: 'phone' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color={statusMap[s]?.color}>{statusMap[s]?.label}</Tag> },
    { title: '套餐', dataIndex: 'plan', key: 'plan', render: (v) => <Tag color="purple">{v}</Tag> },
    { title: '博物馆', dataIndex: 'museums', key: 'museums', render: (v) => `${v} 馆` },
    { title: '设备', dataIndex: 'devices', key: 'devices', render: (v) => `${v} 台` },
    { title: '本月订单', dataIndex: 'orders', key: 'orders', sorter: (a, b) => a.orders - b.orders },
    { title: '本月收入', dataIndex: 'revenue', key: 'revenue' },
    { title: '入驻日期', dataIndex: 'created', key: 'created' },
    { title: '操作', key: 'action', width: 180, render: (_, record) => (
        <Space>
          <Button type="link" size="small" onClick={() => navigate(`/platform/tenants/${record.key}`)}>详情</Button>
          {record.status === 'active' ? (
            <Button type="link" size="small" danger onClick={() => handleStatusChange(record, 'suspended')}>暂停</Button>
          ) : record.status === 'suspended' ? (
            <Button type="link" size="small" onClick={() => handleStatusChange(record, 'active')}>启用</Button>
          ) : null}
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div className="table-operations">
        <Typography.Title level={4} style={{ margin: 0 }}>租户管理</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/platform/tenants/create')}>创建新租户</Button>
      </div>
      <Card>
        <div className="filter-bar">
          <Input placeholder="搜索企业名称/联系人" prefix={<SearchOutlined />} value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: 260 }} allowClear />
          <Select placeholder="状态筛选" value={statusFilter} onChange={setStatusFilter} allowClear style={{ width: 130 }} options={[{ label: '正式', value: 'active' }, { label: '试用', value: 'trial' }, { label: '暂停', value: 'suspended' }, { label: '已注销', value: 'cancelled' }]} />
        </div>
        <Table columns={columns} dataSource={filteredData} pagination={{ pageSize: 10, showTotal: (t) => `共 ${t} 条` }} />
      </Card>
    </div>
  )
}
