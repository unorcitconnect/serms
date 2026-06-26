import { LockOutlined, LoginOutlined, UserOutlined } from '@ant-design/icons'
import { Button, Card, Form, Input, Typography } from 'antd'
import sermsLogo from '../assets/serms-logo.svg'

interface LoginPageProps {
  onLogin: () => void
}

interface LoginFormValues {
  username: string
  password: string
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const handleFinish = () => {
    onLogin()
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F7F8]">
      <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_480px]">
        <section className="relative hidden min-h-screen overflow-hidden bg-[#EAF6F8] p-12 lg:flex lg:flex-col">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#FFFFFF_0%,#EAF6F8_34%,#C8EEF2_62%,#F4F7F8_100%)]" />
          <div className="absolute -left-28 top-20 h-80 w-[36rem] rotate-[-18deg] rounded-[48px] bg-gradient-to-r from-[#11A6B2]/30 via-[#008FA2]/18 to-transparent blur-sm" />
          <div className="absolute bottom-12 right-8 h-96 w-[44rem] rotate-[-24deg] rounded-[56px] bg-gradient-to-r from-white/10 via-[#008FA2]/24 to-[#004F79]/20 blur-[2px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.86),transparent_24%),radial-gradient(circle_at_82%_72%,rgba(17,166,178,0.2),transparent_30%)]" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-r from-transparent to-white/90" />
          <div className="relative flex items-center gap-6">
            <img alt="SERMS logo" className="h-28 w-28 object-contain drop-shadow-lg" src={sermsLogo} />
            <div>
              <Typography.Title level={1} className="m-0 text-[48px] leading-tight text-[#0E2738]">
                SERMS
              </Typography.Title>
              <Typography.Text className="mt-2 block text-sm font-semibold text-[#00798A]">
                Supported by the Home of Hope, Inc.
              </Typography.Text>
            </div>
          </div>
          <div className="relative flex flex-1 items-center">
            <div className="max-w-2xl">
              <Typography.Title className="m-0 max-w-xl text-[42px] leading-tight text-[#0E2738]" level={2}>
                Stakeholder Engagement & Resource Management System
              </Typography.Title>
              <Typography.Paragraph className="mt-5 max-w-lg text-base leading-7 text-[#315568]">
                Coordinate stakeholder records, partnerships, reports, and operational resources from one secure workspace.
              </Typography.Paragraph>
            </div>
          </div>
        </section>

        <section className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
          <Card className="w-full max-w-[420px] border-0 shadow-[0_24px_70px_rgba(14,39,56,0.16)]" styles={{ body: { padding: 32 } }}>
            <div className="mb-8 text-center">
              <img alt="SERMS logo" className="mx-auto h-32 w-32 object-contain" src={sermsLogo} />
              <Typography.Title level={2} className="m-0 mt-5 text-[24px] text-[#0E2738]">
                Sign in to SERMS
              </Typography.Title>
              <Typography.Text className="text-sm text-slate-500">
                Use any username and password to continue.
              </Typography.Text>
            </div>

            <Form<LoginFormValues> layout="vertical" name="serms-login" onFinish={handleFinish} requiredMark={false}>
              <Form.Item label="Username" name="username" rules={[{ required: true, message: 'Enter any username.' }]}>
                <Input
                  allowClear
                  autoComplete="username"
                  prefix={<UserOutlined className="text-slate-400" />}
                  placeholder="admin"
                  size="large"
                />
              </Form.Item>

              <Form.Item label="Password" name="password" rules={[{ required: true, message: 'Enter any password.' }]}>
                <Input.Password
                  autoComplete="current-password"
                  prefix={<LockOutlined className="text-slate-400" />}
                  placeholder="password"
                  size="large"
                />
              </Form.Item>

              <Button block htmlType="submit" icon={<LoginOutlined />} size="large" type="primary">
                Sign in
              </Button>
            </Form>
          </Card>
        </section>
      </div>
    </main>
  )
}
