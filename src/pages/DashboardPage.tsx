import { GiftOutlined, TeamOutlined, UsergroupAddOutlined, WarningFilled } from '@ant-design/icons'
import { Avatar, Card, Progress, Select, Space, Table, Tag, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { dashboardMockByMonth, donors, type DashboardMonth } from '../data/mockData'
import type { Donation } from '../types'

const pesoFormatter = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  minimumFractionDigits: 2,
})

const recentDonationColumns: ColumnsType<Donation> = [
  {
    title: 'Name',
    dataIndex: 'donorId',
    key: 'donorId',
    render: (donorId: number, record) => {
      if (record.anonymousPublicPost) {
        return (
          <Space>
            <Avatar size={26} className="bg-[#EAF8FA] text-[#008FA2]">
              A
            </Avatar>
            <Typography.Text className="text-sm">Anonymous</Typography.Text>
          </Space>
        )
      }

      const donor = donors.find((item) => item.donorId === donorId)
      return (
        <Space>
          <Avatar size={26} className="bg-[#EAF8FA] text-[#008FA2]">
            {donor?.donorName.charAt(0) ?? '?'}
          </Avatar>
          <Typography.Text className="text-sm">{donor?.donorName ?? 'Unknown donor'}</Typography.Text>
        </Space>
      )
    },
  },
  {
    title: 'State',
    key: 'state',
    width: 74,
    render: () => <Typography.Text className="text-sm">Admin</Typography.Text>,
  },
  {
    title: 'Donation',
    dataIndex: 'donationValue',
    key: 'donationValue',
    align: 'right',
    width: 126,
    render: (value: number) => <Typography.Text className="text-sm">{pesoFormatter.format(value)}</Typography.Text>,
  },
]

interface DashboardPageProps {
  donationRecords: Donation[]
  selectedMonth: DashboardMonth
}

export function DashboardPage({ donationRecords, selectedMonth }: DashboardPageProps) {
  const dashboardData = dashboardMockByMonth[selectedMonth]
  const selectedMonthName = selectedMonth.split(' ')[0]
  const selectedYear = selectedMonth.split(' ')[1]
  const monthlyDonationRecords = donationRecords
    .filter((donation) => {
      const donationDate = new Date(`${donation.donationDate}T00:00:00`)
      return (
        donationDate.toLocaleString('en-US', { month: 'long' }) === selectedMonthName &&
        String(donationDate.getFullYear()) === selectedYear
      )
    })
    .sort((first, second) => second.donationDate.localeCompare(first.donationDate))
  const recentDonations = monthlyDonationRecords.length > 0 ? monthlyDonationRecords.slice(0, 5) : dashboardData.recentDonations
  const totalDonations =
    monthlyDonationRecords.length > 0
      ? monthlyDonationRecords.reduce((sum, donation) => sum + donation.donationValue, 0)
      : recentDonations.reduce((sum, donation) => sum + donation.donationValue, 0)
  const trend = dashboardData.trend.map((item) =>
    item.month === selectedMonthName ? { ...item, donation: totalDonations } : item,
  )
  const breakdown = monthlyDonationRecords.length > 0 ? buildDonationBreakdown(monthlyDonationRecords) : dashboardData.breakdown

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={<GiftOutlined />}
          tint="rose"
          title={`Total Donations (${selectedMonth})`}
          value={pesoFormatter.format(totalDonations)}
          subtitle="Total Donations"
        />
        <MetricCard
          icon={<TeamOutlined />}
          tint="teal"
          title="Active Stakeholders"
          value={String(dashboardData.activeStakeholders)}
          subtitle="Active Stakeholders"
        />
        <MetricCard
          icon={<UsergroupAddOutlined />}
          tint="violet"
          title="Active Partnerships"
          value={String(dashboardData.activePartnerships)}
          subtitle="Active Partnerships"
        />
        <MetricCard
          icon={<GiftOutlined />}
          tint="green"
          title="Inventory Status"
          value={String(dashboardData.inventoryStatus)}
          subtitle="Inventory Status"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_376px]">
        <Card
          className="border-slate-200 shadow-sm"
          title={<span className="text-base font-bold text-[#0E2738]">Donation Trend (Last 6 Months)</span>}
          extra={
            <Space>
              <Tag color="blue">Graph</Tag>
              <Select
                size="small"
                defaultValue="Last 6 Months"
                options={[{ value: 'Last 6 Months', label: 'Last 6 Months' }]}
              />
            </Space>
          }
        >
          <TrendChart trend={trend} />
        </Card>

        <Card
          className="border-slate-200 shadow-sm"
          title={<span className="text-base font-bold text-[#0E2738]">Donation Breakdown by Type</span>}
        >
          <div className="grid min-h-56 grid-cols-[1fr_120px] items-center gap-5">
            <DonutChart breakdown={breakdown} />
            <div className="space-y-3">
              {breakdown.map((item) => (
                <div className="flex items-center gap-2 text-sm" key={`${item.label}-${item.color}`}>
                  <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: item.color }} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(460px,0.85fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)]">
        <Card
          className="min-w-0 border-slate-200 shadow-sm"
          extra={<Typography.Link className="text-xs">View all</Typography.Link>}
          title={<span className="text-base font-bold text-[#0E2738]">Recent Donations</span>}
        >
          <Table
            columns={recentDonationColumns}
            dataSource={recentDonations}
            pagination={false}
            rowKey="donationId"
            size="small"
          />
        </Card>

        <Card
          className="min-w-0 border-slate-200 shadow-sm"
          title={<span className="text-base font-bold text-[#0E2738]">Upcoming Partnership Events</span>}
        >
          <CalendarPreview event={dashboardData.partnershipEvent} />
        </Card>

        <Card
          className="min-w-0 border-slate-200 shadow-sm"
          title={<span className="text-base font-bold text-[#0E2738]">Critical Inventory Alerts</span>}
        >
          <div className="space-y-3">
            {dashboardData.inventoryAlerts.map((alert) => {
              const hasCriticalTitle = alert.title.toLowerCase().includes('critical')

              return (
                <div className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-b-0" key={alert.id}>
                  <div>
                    <Typography.Text className="block text-sm font-semibold text-[#0E2738]">{alert.title}</Typography.Text>
                    <Typography.Text className="text-xs text-slate-500">{alert.detail}</Typography.Text>
                  </div>
                  <WarningFilled className="text-lg" style={{ color: hasCriticalTitle ? '#DC2626' : '#0E2738' }} />
                </div>
              )
            })}
          </div>
        </Card>

        <Card
          className="min-w-0 border-slate-200 shadow-sm"
          title={<span className="text-base font-bold text-[#0E2738]">Stakeholder Engagement</span>}
        >
          <div className="grid min-h-48 place-items-center">
            <Progress
              type="circle"
              percent={dashboardData.engagementPercent}
              railColor="#E8EEF5"
              strokeColor="#2658C4"
              format={(percent) => (
                <span className="text-center">
                  <span className="block text-3xl font-bold text-[#0E2738]">{percent}</span>
                  <span className="block text-sm text-slate-500">Progress</span>
                </span>
              )}
            />
          </div>
        </Card>
      </div>
    </div>
  )
}

function buildDonationBreakdown(records: Donation[]) {
  const palette = {
    Monetary: '#2658C4',
    'In-Kind Items': '#3198D5',
    'Service / Hours': '#24A564',
  }
  const totals = records.reduce<Record<Donation['donationType'], number>>(
    (summary, record) => {
      summary[record.donationType] += record.donationValue
      return summary
    },
    { Monetary: 0, 'In-Kind Items': 0, 'Service / Hours': 0 },
  )
  const grandTotal = Object.values(totals).reduce((sum, value) => sum + value, 0)

  return Object.entries(totals)
    .filter(([, value]) => value > 0)
    .map(([label, value]) => ({
      label,
      value: Math.round((value / grandTotal) * 100),
      color: palette[label as Donation['donationType']],
    }))
}

function MetricCard({
  icon,
  subtitle,
  tint,
  title,
  value,
}: {
  icon: React.ReactNode
  subtitle: string
  tint: 'rose' | 'teal' | 'violet' | 'green'
  title: string
  value: string
}) {
  const tintClasses = {
    rose: 'bg-rose-50 text-rose-500',
    teal: 'bg-[#EAF8FA] text-[#008FA2]',
    violet: 'bg-violet-50 text-violet-500',
    green: 'bg-emerald-50 text-emerald-600',
  }

  return (
    <Card className="border-slate-200 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <Typography.Text className="block text-sm font-bold text-[#0E2738]">{title}</Typography.Text>
          <Typography.Title level={2} className="m-0 mt-2 text-[30px] text-[#0E2738]">
            {value}
          </Typography.Title>
          <Typography.Text className="text-sm text-slate-600">{subtitle}</Typography.Text>
        </div>
        <div className={`grid h-9 w-9 place-items-center rounded-full ${tintClasses[tint]}`}>{icon}</div>
      </div>
    </Card>
  )
}

function TrendChart({ trend }: { trend: Array<{ month: string; donation: number; outreach: number }> }) {
  const maxValue = Math.max(...trend.flatMap((item) => [item.donation, item.outreach]))
  const donationPoints = trend
    .map((item, index) => `${index * 20},${90 - (item.donation / maxValue) * 70}`)
    .join(' ')
  const outreachPoints = trend
    .map((item, index) => `${index * 20},${90 - (item.outreach / maxValue) * 70}`)
    .join(' ')

  return (
    <div className="h-56">
      <svg className="h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[20, 40, 60, 80].map((line) => (
          <line key={line} x1="0" x2="100" y1={line} y2={line} stroke="#D9E2E8" strokeDasharray="2 2" />
        ))}
        <polyline fill="none" points={donationPoints} stroke="#0E3B76" strokeLinecap="round" strokeWidth="1.5" />
        <polyline fill="none" points={outreachPoints} stroke="#008FA2" strokeLinecap="round" strokeWidth="1.5" />
      </svg>
      <div className="grid grid-cols-6 gap-2 text-center text-xs text-slate-500">
        {trend.map((item) => (
          <span key={item.month}>{item.month}</span>
        ))}
      </div>
    </div>
  )
}

function DonutChart({ breakdown }: { breakdown: Array<{ value: number; color: string }> }) {
  const gradient = `conic-gradient(${breakdown
    .reduce<{ cursor: number; stops: string[] }>(
      (state, item) => {
        const next = state.cursor + item.value
        state.stops.push(`${item.color} ${state.cursor}% ${next}%`)
        state.cursor = next
        return state
      },
      { cursor: 0, stops: [] },
    )
    .stops.join(', ')})`

  return (
    <div className="mx-auto grid h-44 w-44 place-items-center rounded-full" style={{ background: gradient }}>
      <div className="h-24 w-24 rounded-full bg-white" />
    </div>
  )
}

function CalendarPreview({ event }: { event: { title: string; dateLabel: string; timeLabel: string } }) {
  const days = Array.from({ length: 31 }, (_, index) => index + 1)
  const eventDay = Number(event.dateLabel.match(/\d+/)?.[0] ?? 1)

  return (
    <div>
      <div className="mb-2 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[#0E2738]">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="relative grid grid-cols-7 gap-1 text-center text-sm">
        {days.map((day) => (
          <span
            className={day === eventDay ? 'event-day rounded-md bg-indigo-100 py-1 text-[#0E2738]' : 'py-1 text-[#0E2738]'}
            key={day}
          >
            {day}
          </span>
        ))}
        <div className="calendar-event-popover pointer-events-none absolute left-[38%] top-[35%] w-44 rounded-md border border-slate-200 bg-white p-2 text-left opacity-0 shadow-sm transition-opacity duration-150">
          <Typography.Text className="block text-xs font-bold text-[#0E2738]">{event.title}</Typography.Text>
          <Typography.Text className="block text-xs text-slate-500">{event.timeLabel}</Typography.Text>
          <Typography.Text className="block text-xs font-semibold text-[#0E2738]">Date: {event.dateLabel}</Typography.Text>
        </div>
      </div>
    </div>
  )
}
