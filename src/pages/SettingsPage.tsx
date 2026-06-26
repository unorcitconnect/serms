import { Button, Form, InputNumber, Switch, Typography } from 'antd'
import { ModuleCard } from '../components/ModuleCard'

export function SettingsPage() {
  return (
    <ModuleCard eyebrow="System Settings" maxWidth="max-w-xl" title="Configuration & Parameters">
      <Form initialValues={{ anonymousSummaries: true, threshold: 15 }} layout="vertical">
        <Form.Item label="Data & Privacy Control" name="anonymousSummaries" valuePropName="checked">
          <div className="flex items-center justify-between gap-4 rounded-md border border-slate-200 bg-slate-50 p-3">
            <Typography.Text className="text-sm text-slate-600">
              Enable Anonymous Donation Summaries on Public Feeds
            </Typography.Text>
            <Switch defaultChecked />
          </div>
        </Form.Item>
        <Form.Item label="Critical Inventory Threshold Limits">
          <Typography.Text className="mb-2 block text-xs text-slate-500">
            Flag item stock level alerts when quantities fall below configuration limits:
          </Typography.Text>
          <div className="flex items-center gap-3">
            <Form.Item className="m-0" name="threshold">
              <InputNumber className="w-24 text-center" min={0} />
            </Form.Item>
            <Typography.Text className="text-sm font-medium text-slate-600">units</Typography.Text>
          </div>
        </Form.Item>
        <div className="mb-5 border-t border-slate-200 pt-4">
          <Typography.Text className="block text-sm font-semibold text-[#0E2738]">
            Database System Backups
          </Typography.Text>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Typography.Text className="block text-xs text-slate-500">
                Last automated backup completed:
              </Typography.Text>
              <Typography.Text className="block text-xs font-semibold text-slate-700">
                Yesterday, 11:30 PM
              </Typography.Text>
            </div>
            <Button>RUN MANUAL DATABASE BACKUP NOW</Button>
          </div>
        </div>
        <Button block htmlType="submit" type="primary">
          SAVE SYSTEM PREFERENCES
        </Button>
      </Form>
    </ModuleCard>
  )
}
