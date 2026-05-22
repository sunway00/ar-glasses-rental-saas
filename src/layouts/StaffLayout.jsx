import React, { useContext } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Layout, Avatar, Dropdown, Space, Typography, Badge } from 'antd'
import { LogoutOutlined, BellOutlined } from '@ant-design/icons'
import { UserContext } from '../App'

const { Header, Content } = Layout

export default function StaffLayout() {
  const navigate = useNavigate()
  const { user, setUser } = useContext(UserContext)

  const handleLogout = () => { setUser(null); navigate('/login') }

  const userMenu = {
    items: [{ key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true }],
    onClick: ({ key }) => { if (key === 'logout') handleLogout() },
  }

  return (
    <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <Header style={{ background: '#001529', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Space>
          <span style={{ color: '#fff', fontSize: 20, fontWeight: 700 }}>🏛️ 慧眼AR</span>
          <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14 }}>| 工作人员操作台 · {user?.museumName || '省博物馆'}</span>
        </Space>
        <Space size={20}>
          <Badge count={1} size="small"><BellOutlined style={{ fontSize: 18, color: '#fff', cursor: 'pointer' }} /></Badge>
          <Dropdown menu={userMenu}>
            <Space style={{ cursor: 'pointer' }}>
              <Avatar style={{ backgroundColor: '#1677ff' }}>{user?.name?.[0] || 'S'}</Avatar>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#fff' }}>{user?.name || '工作人员'}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>博物馆工作人员</div>
              </div>
            </Space>
          </Dropdown>
        </Space>
      </Header>
      <Content style={{ padding: 0, background: '#f0f2f5', flex: 1, display: 'flex', flexDirection: 'column' }}><Outlet /></Content>
    </Layout>
  )
}
