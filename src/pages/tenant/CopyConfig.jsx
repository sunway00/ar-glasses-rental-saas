import React, { useState } from 'react'
import { Card, Select, Checkbox, Button, Typography, Space, message, Alert } from 'antd'
import { CopyOutlined } from '@ant-design/icons'

const configOptions = [
  { label: '价格策略（租金/保险/押金/取消窗口）', value: 'price' },
  { label: '支付渠道配置（支付宝/微信商户号）', value: 'payment' },
  { label: '博物馆信息（名称/封面/简介/公告）', value: 'museum_info' },
  { label: '设备介绍（产品图片/功能/使用说明）', value: 'device_intro' },
]

export default function CopyConfig() {
  const [source, setSource] = useState(null)
  const [target, setTarget] = useState(null)
  const [selected, setSelected] = useState([])

  const handleCopy = () => {
    if (!source || !target) { message.warning('请选择源博物馆和目标博物馆'); return }
    if (source === target) { message.warning('源博物馆和目标博物馆不能相同'); return }
    if (selected.length === 0) { message.warning('请至少选择一项配置'); return }
    message.success(`已将 ${selected.length} 项配置从源馆复制到目标馆`)
  }

  return (
    <div>
      <div className="page-header">
        <Typography.Title level={4}>配置跨馆复制</Typography.Title>
        <Typography.Text type="secondary">将已有博物馆的配置快速复制到新馆，避免重复设置</Typography.Text>
      </div>
      <Alert title="配置复制仅在同租户内生效，不会影响其他租户的数据。" type="info" showIcon style={{ marginBottom: 24 }} />
      <Card>
        <Space vertical size="large" style={{ width: '100%' }}>
          <div>
            <Typography.Text strong>选择源博物馆：</Typography.Text>
            <Select placeholder="选择已被配置好的博物馆" value={source} onChange={setSource} style={{ width: 300, marginLeft: 12 }} options={[{ label: '省博物馆 (M001)', value: 'M001' }, { label: '市博物馆分馆 (M002)', value: 'M002' }, { label: '科技馆 (M003)', value: 'M003' }]} />
          </div>
          <div>
            <Typography.Text strong>选择目标博物馆：</Typography.Text>
            <Select placeholder="选择需要接收配置的新博物馆" value={target} onChange={setTarget} style={{ width: 300, marginLeft: 12 }} options={[{ label: '省博物馆 (M001)', value: 'M001' }, { label: '市博物馆分馆 (M002)', value: 'M002' }, { label: '科技馆 (M003)', value: 'M003' }]} />
          </div>
          <div>
            <Typography.Text strong>选择要复制的配置项：</Typography.Text>
            <div style={{ marginTop: 8 }}><Checkbox.Group options={configOptions} value={selected} onChange={setSelected} /></div>
          </div>
          <Button type="primary" icon={<CopyOutlined />} size="large" onClick={handleCopy}>确认复制配置</Button>
        </Space>
      </Card>
    </div>
  )
}
