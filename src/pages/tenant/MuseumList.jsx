import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Row, Col, Card, Tag, Button, Typography, Space, Image } from 'antd'
import { PlusOutlined, BankOutlined, QrcodeOutlined } from '@ant-design/icons'

const museumList = [
  { id: 'M001', name: '省博物馆', cover: 'https://picsum.photos/seed/museum1/400/200', status: 'active', devices: 80, available: 45, renting: 35, orders: 89, qrcode: 'M001' },
  { id: 'M002', name: '市博物馆分馆', cover: 'https://picsum.photos/seed/museum2/400/200', status: 'active', devices: 40, available: 28, renting: 12, orders: 56, qrcode: 'M002' },
  { id: 'M003', name: '科技馆', cover: 'https://picsum.photos/seed/museum3/400/200', status: 'active', devices: 30, available: 22, renting: 8, orders: 34, qrcode: 'M003' },
]

export default function MuseumList() {
  const navigate = useNavigate()

  return (
    <div>
      <div className="table-operations">
        <Typography.Title level={4} style={{ margin: 0 }}>博物馆管理</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/tenant/museums/create')}>新建博物馆</Button>
      </div>
      <div className="museum-card-grid">
        {museumList.map(m => (
          <Card key={m.id} hoverable className="museum-card" cover={<img alt={m.name} src={m.cover} style={{ height: 160, objectFit: 'cover' }} />} actions={[
            <Button type="link" onClick={() => navigate(`/museum/${m.id}`)}>进入管理</Button>,
            <Button type="link" icon={<QrcodeOutlined />}>入口二维码</Button>,
          ]}>
            <Card.Meta
              title={<Space><BankOutlined />{m.name}<Tag color="green">运营中</Tag></Space>}
              description={
                <div>
                  <div style={{ marginBottom: 8 }}><Tag color="blue">在租 {m.renting}台</Tag><Tag color="green">可用 {m.available}台</Tag><Tag>共 {m.devices}台</Tag></div>
                  <Typography.Text type="secondary">今日订单: {m.orders} | 编码: {m.qrcode}</Typography.Text>
                </div>
              }
            />
          </Card>
        ))}
      </div>
    </div>
  )
}
