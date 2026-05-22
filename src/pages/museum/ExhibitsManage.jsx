import React, { useState } from 'react'
import { Card, Table, Button, Tag, Typography, Space, Input, Image, Modal, Form, Select } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, AudioOutlined } from '@ant-design/icons'

const exhibits = [
  { key: '1', name: '青铜鼎', category: '青铜器', era: '商代', hasAudio: true, hasAR: true, status: 'published' },
  { key: '2', name: '青花瓷瓶', category: '陶瓷', era: '明代', hasAudio: true, hasAR: true, status: 'published' },
  { key: '3', name: '山水画长卷', category: '书画', era: '宋代', hasAudio: false, hasAR: true, status: 'draft' },
  { key: '4', name: '玉雕龙纹佩', category: '玉器', era: '汉代', hasAudio: true, hasAR: false, status: 'published' },
  { key: '5', name: '金缕玉衣', category: '玉器', era: '西汉', hasAudio: true, hasAR: true, status: 'published' },
]

export default function ExhibitsManage() {
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const [editForm] = Form.useForm()

  const columns = [
    { title: '缩略图', key: 'image', render: () => <Image src="https://picsum.photos/seed/exhibit/80/60" width={60} height={45} style={{ borderRadius: 4, objectFit: 'cover' }} preview={false} /> },
    { title: '展品名称', dataIndex: 'name', key: 'name', render: (t) => <Typography.Text strong>{t}</Typography.Text> },
    { title: '分类', dataIndex: 'category', key: 'category', render: (v) => <Tag>{v}</Tag> },
    { title: '年代', dataIndex: 'era', key: 'era' },
    { title: '音频讲解', dataIndex: 'hasAudio', key: 'hasAudio', render: (v) => v ? <Tag icon={<AudioOutlined />} color="blue">已上传</Tag> : <Tag>未上传</Tag> },
    { title: 'AR内容', dataIndex: 'hasAR', key: 'hasAR', render: (v) => v ? <Tag color="green">已关联</Tag> : <Tag>未关联</Tag> },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color={s === 'published' ? 'green' : 'orange'}>{s === 'published' ? '已发布' : '草稿'}</Tag> },
    { title: '操作', key: 'action', render: () => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => setOpen(true)}>编辑</Button>
          <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div className="table-operations">
        <Typography.Title level={4} style={{ margin: 0 }}>展品内容管理</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />}>新增展品</Button>
      </div>
      <Card>
        <div className="filter-bar">
          <Input placeholder="搜索展品名称" prefix={<SearchOutlined />} value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: 240 }} allowClear />
          <Select placeholder="分类筛选" allowClear style={{ width: 140 }} options={[{ label: '青铜器', value: '青铜器' }, { label: '陶瓷', value: '陶瓷' }, { label: '书画', value: '书画' }, { label: '玉器', value: '玉器' }]} />
        </div>
        <Table columns={columns} dataSource={exhibits.filter(e => !search || e.name.includes(search))} pagination={{ pageSize: 10 }} />
      </Card>
      <Modal title="编辑展品" open={open} onOk={() => setOpen(false)} onCancel={() => setOpen(false)} width={720}>
        <Form form={editForm} layout="vertical">
          <Form.Item name="name" label="展品名称"><Input placeholder="请输入展品名称" /></Form.Item>
          <Form.Item name="category" label="分类"><Select options={[{ label: '青铜器', value: '青铜器' }, { label: '陶瓷', value: '陶瓷' }, { label: '书画', value: '书画' }, { label: '玉器', value: '玉器' }]} /></Form.Item>
          <Form.Item name="era" label="年代"><Input placeholder="如：商代、明代" /></Form.Item>
          <Form.Item name="desc" label="简介"><Input.TextArea rows={3} /></Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
