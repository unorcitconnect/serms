import {
  BellOutlined,
  CalendarOutlined,
  DashboardOutlined,
  DownOutlined,
  FileTextOutlined,
  GiftOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ShakeOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Button, Layout, Menu, Select, Space, Typography } from 'antd'
import type { MenuProps } from 'antd'
import { useState } from 'react'
import type { ReactNode } from 'react'
import sermsLogo from '../assets/serms-logo.svg'
import type { DashboardMonth } from '../data/mockData'

const { Header, Sider, Content } = Layout

export type PageKey = 'dashboard' | 'donations' | 'stakeholders' | 'partnerships' | 'reports' | 'settings'

const menuItems: MenuProps['items'] = [
  { key: 'dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
  { key: 'donations', icon: <GiftOutlined />, label: 'Donations' },
  { key: 'stakeholders', icon: <TeamOutlined />, label: 'Stakeholders' },
  { key: 'partnerships', icon: <ShakeOutlined />, label: 'Partnerships (UNO-R)' },
  { key: 'reports', icon: <FileTextOutlined />, label: 'Reports' },
  { key: 'settings', icon: <SettingOutlined />, label: 'Settings' },
]

interface AppShellProps {
  activePage: PageKey
  children: ReactNode
  dashboardMonth: DashboardMonth
  dashboardMonthOptions: DashboardMonth[]
  onDashboardMonthChange: (month: DashboardMonth) => void
  onLogout: () => void
  onPageChange: (page: PageKey) => void
}

export function AppShell({
  activePage,
  children,
  dashboardMonth,
  dashboardMonthOptions,
  onDashboardMonthChange,
  onLogout,
  onPageChange,
}: AppShellProps) {
  const [isMobileSidebar, setIsMobileSidebar] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

  const handleSidebarBreakpoint = (broken: boolean) => {
    setIsMobileSidebar(broken)
    setIsSidebarCollapsed(broken)
  }

  const handlePageChange = (page: PageKey) => {
    onPageChange(page)

    if (isMobileSidebar) {
      setIsSidebarCollapsed(true)
    }
  }

  return (
    <Layout className="min-h-screen bg-[#F4F7F8]" hasSider>
      {isMobileSidebar && !isSidebarCollapsed ? (
        <button
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 cursor-default border-0 bg-[#0E2738]/35 p-0 lg:hidden"
          onClick={() => setIsSidebarCollapsed(true)}
          type="button"
        />
      ) : null}
      <Sider
        breakpoint="lg"
        collapsed={isSidebarCollapsed}
        collapsedWidth={isMobileSidebar ? 0 : 72}
        collapsible
        onBreakpoint={handleSidebarBreakpoint}
        onCollapse={setIsSidebarCollapsed}
        trigger={null}
        width={224}
        className={`z-50 border-r border-slate-200 bg-white shadow-sm transition-all duration-200 ${
          isMobileSidebar ? 'fixed inset-y-0 left-0 h-screen' : 'relative'
        }`}
        theme="light"
      >
        <div className={`flex h-16 items-center border-b border-slate-200 ${isSidebarCollapsed ? 'justify-center px-2' : 'gap-3 px-4'}`}>
          <img alt="SERMS logo" className="h-11 w-11 shrink-0 object-contain" src={sermsLogo} />
          <div className={`min-w-0 leading-tight ${isSidebarCollapsed ? 'hidden' : 'block'}`}>
            <Typography.Text className="block text-base font-bold text-[#0E2738]">SERMS</Typography.Text>
            <Typography.Text className="block truncate text-xs font-medium text-slate-500">Home of Hope</Typography.Text>
          </div>
        </div>
        <Menu
          className={`serms-menu border-0 py-4 ${isSidebarCollapsed ? 'px-2' : 'px-3'}`}
          inlineCollapsed={isSidebarCollapsed && !isMobileSidebar}
          items={menuItems}
          mode="inline"
          selectedKeys={[activePage]}
          onClick={({ key }) => handlePageChange(key as PageKey)}
        />
      </Sider>

      <Layout className="bg-[#F4F7F8]">
        <Header
          className="serms-header flex h-16 items-center justify-between gap-3 border-b border-slate-200 px-3 sm:px-5 lg:px-6"
          style={{ backgroundColor: '#0E2738' }}
        >
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Button
              aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="text-white"
              icon={isSidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              shape="circle"
              type="text"
              onClick={() => setIsSidebarCollapsed((collapsed) => !collapsed)}
            />
            <Typography.Title level={3} className="m-0 truncate text-[16px] font-bold leading-none text-white sm:text-[20px] lg:text-[22px]">
              SERMS Management Dashboard
            </Typography.Title>
          </div>
          <Space size={12} className="hidden md:flex">
            <Button className="text-white" icon={<BellOutlined />} shape="circle" type="text" />
            <Space size={8}>
              <UserOutlined className="text-base text-white" />
              <div className="leading-tight">
                <Typography.Text className="block whitespace-nowrap text-sm font-semibold text-white">
                  Welcome, Admin!
                </Typography.Text>
              </div>
              <DownOutlined className="text-xs text-white/75" />
            </Space>
            <Button aria-label="Log out" className="text-white" icon={<LogoutOutlined />} shape="circle" type="text" onClick={onLogout} />
          </Space>
        </Header>

        <Content className="min-w-0 p-3 sm:p-4 lg:p-6">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <Typography.Title level={2} className="m-0 text-[20px] text-[#0E2738] sm:text-[24px]">
              {pageTitles[activePage]}
            </Typography.Title>
            {activePage === 'dashboard' ? (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <Select
                  className="w-full sm:w-36"
                  onChange={onDashboardMonthChange}
                  options={dashboardMonthOptions.map((month) => ({ value: month, label: month }))}
                  suffixIcon={<CalendarOutlined />}
                  value={dashboardMonth}
                />
                <Button className="w-full sm:w-auto" type="primary" onClick={() => handlePageChange('donations')}>
                  Manage Donations
                </Button>
              </div>
            ) : null}
          </div>
          {children}
        </Content>
      </Layout>
    </Layout>
  )
}

const pageTitles: Record<PageKey, string> = {
  dashboard: 'Dashboard',
  donations: 'Donations',
  stakeholders: 'Stakeholders',
  partnerships: 'Partnerships',
  reports: 'Reports',
  settings: 'Settings',
}
