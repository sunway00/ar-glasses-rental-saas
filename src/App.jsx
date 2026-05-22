import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import PlatformLayout from './layouts/PlatformLayout'
import TenantLayout from './layouts/TenantLayout'
import MuseumLayout from './layouts/MuseumLayout'
import StaffLayout from './layouts/StaffLayout'
import RentalPage from './pages/visitor/RentalPage'

import PlatformDashboard from './pages/platform/Dashboard'
import TenantList from './pages/platform/TenantList'
import TenantCreate from './pages/platform/TenantCreate'
import TenantDetail from './pages/platform/TenantDetail'
import PlanManagement from './pages/platform/PlanManagement'

import TenantDashboard from './pages/tenant/Dashboard'
import MuseumList from './pages/tenant/MuseumList'
import MuseumCreate from './pages/tenant/MuseumCreate'
import StaffAccounts from './pages/tenant/StaffAccounts'
import BillingPage from './pages/tenant/Billing'
import CopyConfig from './pages/tenant/CopyConfig'

import MuseumDashboard from './pages/museum/Dashboard'
import PriceConfig from './pages/museum/PriceConfig'
import PaymentConfig from './pages/museum/PaymentConfig'
import MuseumInfoEdit from './pages/museum/MuseumInfoEdit'
import DeviceIntroEdit from './pages/museum/DeviceIntroEdit'
import ExhibitsManage from './pages/museum/ExhibitsManage'
import DeviceManage from './pages/museum/DeviceManage'
import OrderManage from './pages/museum/OrderManage'
import MuseumReports from './pages/museum/Reports'

import StaffDesk from './pages/staff/StaffDesk'

const UserContext = React.createContext(null)
export { UserContext }

function App() {
  const [user, setUser] = useState(null)

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/rent" element={<RentalPage />} />
        <Route path="/rent/:museumCode" element={<RentalPage />} />
        <Route path="/platform" element={<PlatformLayout />}>
          <Route index element={<PlatformDashboard />} />
          <Route path="tenants" element={<TenantList />} />
          <Route path="tenants/create" element={<TenantCreate />} />
          <Route path="tenants/:id" element={<TenantDetail />} />
          <Route path="plans" element={<PlanManagement />} />
        </Route>
        <Route path="/tenant" element={<TenantLayout />}>
          <Route index element={<TenantDashboard />} />
          <Route path="museums" element={<MuseumList />} />
          <Route path="museums/create" element={<MuseumCreate />} />
          <Route path="staff" element={<StaffAccounts />} />
          <Route path="billing" element={<BillingPage />} />
          <Route path="copy-config" element={<CopyConfig />} />
        </Route>
        <Route path="/museum/:museumId" element={<MuseumLayout />}>
          <Route index element={<MuseumDashboard />} />
          <Route path="price" element={<PriceConfig />} />
          <Route path="payment" element={<PaymentConfig />} />
          <Route path="info" element={<MuseumInfoEdit />} />
          <Route path="device-intro" element={<DeviceIntroEdit />} />
          <Route path="exhibits" element={<ExhibitsManage />} />
          <Route path="devices" element={<DeviceManage />} />
          <Route path="orders" element={<OrderManage />} />
          <Route path="reports" element={<MuseumReports />} />
        </Route>
        <Route path="/staff" element={<StaffLayout />}>
          <Route index element={<StaffDesk />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </UserContext.Provider>
  )
}

export default App
