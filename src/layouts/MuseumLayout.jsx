import React, { useState, useContext } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Avatar, Dropdown, Space, Typography, Select, Badge } from 'antd'
import {
  DashboardOutlined, DollarOutlined, AlipayOutlined, BankOutlined,
  ExperimentOutlined, PictureOutlined, LaptopOutlined, FileTextOutlined,
  BarChartOutlined, LogoutOutlined, BellOutlined,
} from '@ant-design/icons'
import { UserContext } from '../App'

const { Header, Sider, Content } = Layout
const { Option } = Select

export default function MuseumLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, setUser } = useContext(UserContext)
  const museumId = location.pathname.split('/')[2] || 'M001'
  const [currentMuseum, setCurrentMuseum] = useState('M001')

  const museumList = [
    { id: 'M001', name: '省博物馆' },
    { id: 'M002', name: '市博物馆分馆' },
    { id: 'M003', name: '科技馆' },
  ]

  const menuItems = [
    { key: `/museum/${museumId}`, icon: <DashboardOutlined />, label: '博物馆概览' },
    { key: `/museum/${museumId}/price`, icon: <DollarOutlined />, label: '价格策略' },
    { key: `/museum/${museumId}/payment`, icon: <AlipayOutlined />, label: '支付渠道' },
    { key: `/museum/${museumId}/info`, icon: <BankOutlined />, label: '博物馆信息' },
    { key: `/museum/${museumId}/device-intro`, icon: <ExperimentOutlined />, label: '设备介绍' },
    { key: `/museum/${museumId}/exhibits`, icon: <PictureOutlined />, label: '展品内容' },
    { key: `/museum/${museumId}/devices`, icon: <LaptopOutlined />, label: '设备管理' },
    { key: `/museum/${museumId}/orders`, icon: <FileTextOutlined />, label: '订单管理' },
    { key: `/museum/${museumId}/reports`, icon: <BarChartOutlined />, label: '数据报表' },
  ]

  const currentPath = '/' + location.pathname.split('/').slice(1, 4).join('/')
  const selectedKey = menuItems.find(m => m.key === currentPath)?.key || `/museum/${museumId}`

  const handleLogout = () => { setUser(null); navigate('/login') }

  const userMenu = {
    items: [{ key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true }],
    onClick: ({ key }) => { if (key === 'logout') handleLogout() },
  }

  const handleMuseumChange = (value) => {
    setCurrentMuseum(value)
    const suffix = '/' + location.pathname.split('/').slice(4).join('/')
    navigate(`/museum/${value}${suffix === '' ? '' : suffix}`)
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={240} theme="dark">
        <div style={{ padding: '16px' }}>
          <Select value={currentMuseum} onChange={handleMuseumChange} style={{ width: '100%' }}>
            {museumList.map(m => <Option key={m.id} value={m.id}>{m.name}</Option>)}
          </Select>
        </div>
        <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]} items={menuItems} onClick={({ key }) => navigate(key)} />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
          <Typography.Title level={5} style={{ margin: 0 }}>{museumList.find(m => m.id === currentMuseum)?.name} · 运营管理</Typography.Title>
          <Space size={20}>
            <Badge count={2} size="small"><BellOutlined style={{ fontSize: 18, cursor: 'pointer' }} /></Badge>
            <Dropdown menu={userMenu}>
              <Space style={{ cursor: 'pointer' }}>
                <Avatar style={{ backgroundColor: '#fa8c16' }}>{user?.name?.[0] || 'M'}</Avatar>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{user?.name || '博物馆管理员'}</div>
                  <div style={{ fontSize: 11, color: '#8c8c8c' }}>{user?.role === 'tenant_admin' ? '租户管理员' : '博物馆运营管理员'}</div>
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
