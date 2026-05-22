import React, { useContext } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Avatar, Dropdown, Space, Typography, Badge } from 'antd'
import {
  DashboardOutlined, BankOutlined, UserOutlined, DollarOutlined,
  CopyOutlined, LogoutOutlined, BellOutlined,
} from '@ant-design/icons'
import { UserContext } from '../App'

const { Header, Sider, Content } = Layout

const menuItems = [
  { key: '/tenant', icon: <DashboardOutlined />, label: '租户控制台' },
  { key: '/tenant/museums', icon: <BankOutlined />, label: '博物馆管理' },
  { key: '/tenant/staff', icon: <UserOutlined />, label: '员工账号管理' },
  { key: '/tenant/billing', icon: <DollarOutlined />, label: '计费账单' },
  { key: '/tenant/copy-config', icon: <CopyOutlined />, label: '配置复制' },
]

export default function TenantLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, setUser } = useContext(UserContext)

  const selectedKey = '/' + location.pathname.split('/').slice(1, 3).join('/')

  const handleLogout = () => { setUser(null); navigate('/login') }

  const userMenu = {
    items: [{ key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true }],
    onClick: ({ key }) => { if (key === 'logout') handleLogout() },
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={240} theme="dark">
        <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 16, fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>🏛️ {user?.tenantName || '租户后台'}</div>
        <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]} items={menuItems} onClick={({ key }) => navigate(key)} />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
          <Typography.Title level={5} style={{ margin: 0 }}>租户管理后台 · {user?.tenantName || '某文化集团'}</Typography.Title>
          <Space size={20}>
            <Badge count={1} size="small"><BellOutlined style={{ fontSize: 18, cursor: 'pointer' }} /></Badge>
            <Dropdown menu={userMenu}>
              <Space style={{ cursor: 'pointer' }}>
                <Avatar style={{ backgroundColor: '#52c41a' }}>{user?.name?.[0] || 'T'}</Avatar>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{user?.name || '租户管理员'}</div>
                  <div style={{ fontSize: 11, color: '#8c8c8c' }}>租户管理员</div>
                </div>
              </Space>
            </Dropdown>
          </Space>
        </Header>
        <Content style={{ margin: 16, padding: 24, background: '#fff', borderRadius: 8, minHeight: 280 }}><Outlet /></Content>
      </Layout>
    </Layout>
  )
}
