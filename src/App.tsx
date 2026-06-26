import { ConfigProvider, theme } from 'antd'
import { useState } from 'react'
import { dashboardMockByMonth, dashboardMonths, type DashboardMonth } from './data/mockData'
import { AppShell, type PageKey } from './layouts/AppShell'
import { DashboardPage } from './pages/DashboardPage'
import { DonationsPage } from './pages/DonationsPage'
import { PartnershipsPage } from './pages/PartnershipsPage'
import { ReportsPage } from './pages/ReportsPage'
import { SettingsPage } from './pages/SettingsPage'
import { StakeholdersPage } from './pages/StakeholdersPage'
import { addDonationRecord, loadDonationRecords } from './services/donationStorage'
import type { Donation } from './types'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState<PageKey>('dashboard')
  const [dashboardMonth, setDashboardMonth] = useState<DashboardMonth>('June 2026')
  const [donationRecords, setDonationRecords] = useState<Donation[]>(() => loadDonationRecords())

  const handleDonationCreate = (donation: Donation) => {
    const nextDonations = addDonationRecord(donation)
    setDonationRecords(nextDonations)
    setDashboardMonth('June 2026')
    setActivePage('dashboard')
  }

  const pageMap: Record<PageKey, React.ReactNode> = {
    dashboard: <DashboardPage donationRecords={donationRecords} selectedMonth={dashboardMonth} />,
    donations: <DonationsPage donationRecords={donationRecords} onDonationCreate={handleDonationCreate} />,
    stakeholders: <StakeholdersPage />,
    partnerships: <PartnershipsPage />,
    reports: <ReportsPage />,
    settings: <SettingsPage />,
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#0E2738',
          colorInfo: '#008FA2',
          colorSuccess: '#11A6B2',
          colorText: '#0E2738',
          colorBgLayout: '#F4F7F8',
          borderRadius: 8,
          fontFamily: '"Geist Sans", "Segoe UI", system-ui, sans-serif',
        },
        components: {
          Button: {
            colorPrimary: '#008FA2',
            colorPrimaryHover: '#0E2738',
            controlHeight: 40,
            borderRadius: 8,
          },
          Card: {
            headerFontSize: 16,
          },
          Form: {
            labelColor: '#0E2738',
            labelFontSize: 14,
            itemMarginBottom: 18,
          },
          Input: {
            activeBorderColor: '#008FA2',
            hoverBorderColor: '#11A6B2',
          },
          InputNumber: {
            activeBorderColor: '#008FA2',
            hoverBorderColor: '#11A6B2',
          },
          Menu: {
            itemSelectedBg: '#E9EEF9',
            itemSelectedColor: '#0E2738',
          },
          Select: {
            activeBorderColor: '#008FA2',
            hoverBorderColor: '#11A6B2',
          },
          Table: {
            cellFontSize: 13,
            headerBg: '#FFFFFF',
          },
        },
      }}
    >
      <AppShell
        activePage={activePage}
        dashboardMonth={dashboardMonth}
        dashboardMonthOptions={dashboardMonths}
        onDashboardMonthChange={(month) => {
          if (month in dashboardMockByMonth) {
            setDashboardMonth(month as DashboardMonth)
          }
        }}
        onPageChange={setActivePage}
      >
        {pageMap[activePage]}
      </AppShell>
    </ConfigProvider>
  )
}

export default App
