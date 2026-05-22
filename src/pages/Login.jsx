import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { Form, Input, Button, Select, message, Space } from 'antd'
import { UserOutlined, LockOutlined, SafetyCertificateOutlined } from '@ant-design/icons'
import { UserContext } from '../App'

const roleOptions = [
  { label: '平台超级管理员', value: 'platform_admin', path: '/platform' },
  { label: '租户管理员', value: 'tenant_admin', path: '/tenant' },
  { label: '博物馆运营管理员', value: 'museum_admin', path: '/museum/M001' },
  { label: '博物馆工作人员', value: 'staff', path: '/staff' },
]

export default function Login() {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { setUser } = useContext(UserContext)

  const onFinish = (values) => {
    setLoading(true)
    setTimeout(() => {
      const role = roleOptions.find(r => r.value === values.role)
      setUser({
        name: values.username || '管理员',
        role: values.role,
        tenantId: 'T001',
        tenantName: '某文化集团',
        museumId: values.role === 'museum_admin' ? 'M001' : null,
        museumName: values.role === 'museum_admin' ? '省博物馆' : null,
      })
      setLoading(false)
      message.success('登录成功')
      navigate(role.path)
    }, 800)
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🏛️ 慧眼AR眼镜租赁SaaS平台</h1>
        <p>博物馆AR眼镜租赁 · 多租户管理平台</p>
        <Form layout="vertical" onFinish={onFinish} size="large">
          <Form.Item name="role" rules={[{ required: true, message: '请选择登录角色' }]}>
            <Select placeholder="选择登录角色" options={roleOptions} prefix={<SafetyCertificateOutlined />} />
          </Form.Item>
          <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input prefix={<UserOutlined />} placeholder="用户名" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="密码" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>登录系统</Button>
          </Form.Item>
        </Form>
        <Space vertical style={{ width: '100%' }} size="small">
          <div style={{ textAlign: 'center', fontSize: 12, color: '#8c8c8c' }}>原型演示版 · 点击登录即可体验不同角色</div>
          <Button type="link" block onClick={() => navigate('/rent/M001')}>游客入口 → 扫码租赁AR眼镜</Button>
        </Space>
      </div>
    </div>
  )
}
