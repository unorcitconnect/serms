import { Card, Typography } from 'antd'
import type { ReactNode } from 'react'

interface ModuleCardProps {
  eyebrow: string
  title: string
  children: ReactNode
  maxWidth?: string
}

export function ModuleCard({ eyebrow, title, children, maxWidth = 'max-w-5xl' }: ModuleCardProps) {
  return (
    <div className="serms-module-surface flex justify-center rounded-xl px-2 py-5 sm:px-6 lg:px-8 lg:py-8">
      <Card
        className={`serms-module-card w-full ${maxWidth} overflow-hidden border-0 shadow-xl shadow-[#004F79]/10`}
        styles={{ body: { padding: 0 } }}
      >
        <div className="relative overflow-hidden border-b border-slate-200 bg-white px-5 py-6 sm:px-7 lg:px-9">
          <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-[#E7F7F9]" />
          <div className="relative">
            <Typography.Text className="text-xs font-bold uppercase tracking-wider text-[#008FA2]">
              {eyebrow}
            </Typography.Text>
            <Typography.Title level={3} className="m-0 mt-1 text-[22px] text-[#0E2738]">
              {title}
            </Typography.Title>
          </div>
        </div>
        <div className="bg-white p-5 sm:p-7 lg:p-9">{children}</div>
      </Card>
    </div>
  )
}
