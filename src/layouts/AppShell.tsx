import {
  BellOutlined,
  CalendarOutlined,
  DashboardOutlined,
  DownOutlined,
  FileTextOutlined,
  GiftOutlined,
  HomeOutlined,
  ShakeOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Avatar, Button, Layout, Menu, Select, Space, Typography } from 'antd'
import type { MenuProps } from 'antd'
import type { ReactNode } from 'react'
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
  onPageChange: (page: PageKey) => void
}

export function AppShell({
  activePage,
  children,
  dashboardMonth,
  dashboardMonthOptions,
  onDashboardMonthChange,
  onPageChange,
}: AppShellProps) {
  return (
    <Layout className="min-h-screen bg-[#F4F7F8]">
      <Sider
        breakpoint="lg"
        collapsedWidth={0}
        width={224}
        className="border-r border-slate-200 bg-white"
        theme="light"
      >
        <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-5">
          <div className="grid h-9 w-9 place-items-center rounded-md border border-[#11A6B2]/30 bg-[#F4F7F8] text-[#008FA2]">
            <HomeOutlined />
          </div>
          <Typography.Text className="text-base font-bold text-[#0E2738]">Home of Hope</Typography.Text>
        </div>
        <Menu
          className="serms-menu border-0 px-3 py-4"
          items={menuItems}
          mode="inline"
          selectedKeys={[activePage]}
          onClick={({ key }) => onPageChange(key as PageKey)}
        />
      </Sider>

      <Layout className="bg-[#F4F7F8]">
        <Header
          className="serms-header flex h-16 items-center justify-between border-b border-slate-200 px-5 lg:px-6"
          style={{ backgroundColor: '#0E2738' }}
        >
          <Typography.Title level={3} className="m-0 text-[22px] font-bold leading-none text-white">
            SERMS web dashboard UI
          </Typography.Title>
          <Space size={16} className="hidden sm:flex">
            <Button className="text-white" icon={<BellOutlined />} shape="circle" type="text" />
            <Space className="rounded-full border border-white/15 bg-white/10 px-3 py-1 shadow-sm" size={10}>
              <Avatar className="bg-white text-[#0E2738]" icon={<UserOutlined />} />
              <div className="leading-tight">
                <Typography.Text className="block whitespace-nowrap text-sm font-semibold text-white">
                  Welcome, Admin!
                </Typography.Text>
              </div>
              <DownOutlined className="text-xs text-white/75" />
            </Space>
          </Space>
        </Header>

        <Content className="p-4 lg:p-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Typography.Title level={2} className="m-0 text-[24px] text-[#0E2738]">
              {pageTitles[activePage]}
            </Typography.Title>
            {activePage === 'dashboard' ? (
              <Space>
                <Select
                  className="w-36"
                  onChange={onDashboardMonthChange}
                  options={dashboardMonthOptions.map((month) => ({ value: month, label: month }))}
                  suffixIcon={<CalendarOutlined />}
                  value={dashboardMonth}
                />
                <Button type="primary" onClick={() => onPageChange('donations')}>
                  Manage Donations
                </Button>
              </Space>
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
