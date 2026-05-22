import React, { useContext } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Avatar, Dropdown, Space, Typography, Badge } from 'antd'
import {
  DashboardOutlined, TeamOutlined, GoldOutlined,
  LogoutOutlined, BellOutlined, SettingOutlined,
} from '@ant-design/icons'
import { UserContext } from '../App'

const { Header, Sider, Content } = Layout

const menuItems = [
  { key: '/platform', icon: <DashboardOutlined />, label: '平台运营概览' },
  { key: '/platform/tenants', icon: <TeamOutlined />, label: '租户管理' },
  { key: '/platform/plans', icon: <GoldOutlined />, label: '套餐方案管理' },
]

export default function PlatformLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, setUser } = useContext(UserContext)

  const selectedKey = '/' + location.pathname.split('/').slice(1, 3).join('/')

  const handleLogout = () => { setUser(null); navigate('/login') }

  const userMenu = {
    items: [
      { key: 'profile', icon: <SettingOutlined />, label: '个人设置' },
      { type: 'divider' },
      { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
    ],
    onClick: ({ key }) => { if (key === 'logout') handleLogout() },
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={240} theme="dark" style={{ overflow: 'auto' }}>
        <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 18, fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>🏛️ 慧眼SaaS</div>
        <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]} items={menuItems} onClick={({ key }) => navigate(key)} />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
          <Typography.Title level={5} style={{ margin: 0 }}>平台管理后台</Typography.Title>
          <Space size={20}>
            <Badge count={3} size="small"><BellOutlined style={{ fontSize: 18, cursor: 'pointer' }} /></Badge>
            <Dropdown menu={userMenu}>
              <Space style={{ cursor: 'pointer' }}>
                <Avatar style={{ backgroundColor: '#1677ff' }}>{user?.name?.[0] || 'P'}</Avatar>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{user?.name || '平台管理员'}</div>
                  <div style={{ fontSize: 11, color: '#8c8c8c' }}>平台超级管理员</div>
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
