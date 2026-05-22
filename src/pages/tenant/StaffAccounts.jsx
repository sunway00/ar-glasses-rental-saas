import React from 'react'
import { Card, Table, Button, Tag, Typography, Space, Modal, Form, Input, Select, message } from 'antd'
import { PlusOutlined } from '@ant-design/icons'

const accounts = [
  { key: '1', name: '张管理', phone: '13800000101', role: 'museum_admin', museum: '省博物馆', status: 'active' },
  { key: '2', name: '李管理', phone: '13800000102', role: 'museum_admin', museum: '市博物馆分馆', status: 'active' },
  { key: '3', name: '王工作', phone: '13800000201', role: 'staff', museum: '省博物馆', status: 'active' },
  { key: '4', name: '赵工作', phone: '13800000202', role: 'staff', museum: '省博物馆', status: 'active' },
  { key: '5', name: '陈工作', phone: '13800000203', role: 'staff', museum: '市博物馆分馆', status: 'disabled' },
  { key: '6', name: '刘工作', phone: '13800000301', role: 'staff', museum: '科技馆', status: 'active' },
]

const roleMap = { museum_admin: '博物馆运营管理员', staff: '博物馆工作人员' }
const roleColorMap = { museum_admin: 'blue', staff: 'green' }

export default function StaffAccounts() {
  const [open, setOpen] = React.useState(false)
  const [form] = Form.useForm()

  const columns = [
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '手机号', dataIndex: 'phone', key: 'phone' },
    { title: '角色', dataIndex: 'role', key: 'role', render: (v) => <Tag color={roleColorMap[v]}>{roleMap[v]}</Tag> },
    { title: '绑定博物馆', dataIndex: 'museum', key: 'museum' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color={s === 'active' ? 'green' : 'default'}>{s === 'active' ? '正常' : '已停用'}</Tag> },
    { title: '操作', key: 'action', render: (_, record) => (
        <Space>
          <Button type="link" size="small">重置密码</Button>
          {record.status === 'active' ? <Button type="link" size="small" danger>停用</Button> : <Button type="link" size="small">启用</Button>}
        </Space>
      ),
    },
  ]

  const handleCreate = () => { form.validateFields().then(values => { message.success('账号创建成功'); setOpen(false); form.resetFields() }) }

  return (
    <div>
      <div className="table-operations">
        <Typography.Title level={4} style={{ margin: 0 }}>员工账号管理</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>创建账号</Button>
      </div>
      <Card>
        <Table columns={columns} dataSource={accounts} pagination={false} />
        <div style={{ marginTop: 16, padding: 12, background: '#f0f5ff', borderRadius: 8 }}>
          <Typography.Text strong>账号绑定规则：</Typography.Text>
          <ul style={{ margin: '8px 0 0 16px', color: '#595959', fontSize: 13 }}>
            <li>工作人员（Staff）绑定一个博物馆，仅在该馆操作台登录</li>
            <li>博物馆管理员（MuseumAdmin）绑定一个博物馆，管理该馆运营数据</li>
            <li>租户管理员（TenantAdmin）不绑定博物馆，可查看全租户数据</li>
          </ul>
        </div>
      </Card>
      <Modal title="创建员工账号" open={open} onOk={handleCreate} onCancel={() => setOpen(false)} destroyOnHidden>
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="姓名" rules={[{ required: true }]}><Input placeholder="请输入姓名" /></Form.Item>
          <Form.Item name="phone" label="手机号" rules={[{ required: true }]}><Input placeholder="请输入手机号" /></Form.Item>
          <Form.Item name="role" label="角色" rules={[{ required: true }]}><Select placeholder="选择角色" options={[{ label: '博物馆运营管理员', value: 'museum_admin' }, { label: '博物馆工作人员', value: 'staff' }]} /></Form.Item>
          <Form.Item name="museum" label="绑定博物馆" rules={[{ required: true }]}><Select placeholder="选择博物馆" options={[{ label: '省博物馆', value: 'M001' }, { label: '市博物馆分馆', value: 'M002' }, { label: '科技馆', value: 'M003' }]} /></Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
