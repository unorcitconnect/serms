import { Button, Checkbox, Form, Radio, Select } from 'antd'
import { ModuleCard } from '../components/ModuleCard'

export function ReportsPage() {
  return (
    <ModuleCard eyebrow="Reports Generator" maxWidth="max-w-xl" title="Compile System Data & Analytics">
      <Form
        initialValues={{
          modulePool: 'Donation Trend Summaries & Breakdown',
          range: 'Last 6 Months',
          format: 'Excel Sheet (.xlsx)',
          inclusions: ['Include Anonymized Logs', 'Include Trend Line Graphs'],
        }}
        layout="vertical"
      >
        <Form.Item label="Target Module Pool" name="modulePool">
          <Select
            options={[
              { value: 'Donation Trend Summaries & Breakdown', label: 'Donation Trend Summaries & Breakdown' },
              { value: 'Active Stakeholder Logs', label: 'Active Stakeholder Logs' },
              { value: 'Critical Inventory Alerts', label: 'Critical Inventory Alerts' },
              { value: 'Partnership MOA Status Matrix', label: 'Partnership MOA Status Matrix' },
            ]}
          />
        </Form.Item>
        <Form.Item label="Date Range Parameter" name="range">
          <Radio.Group>
            <Radio value="Current Month">Current Month</Radio>
            <Radio value="Last 6 Months">Last 6 Months</Radio>
            <Radio value="Custom Semester Range">Custom Semester Range</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item label="File Export Format" name="format">
          <Radio.Group className="rounded-md border border-slate-200 bg-slate-50 p-3">
            <Radio value="PDF Document (.pdf)">PDF Document (.pdf)</Radio>
            <Radio value="Excel Sheet (.xlsx)">Excel Sheet (.xlsx)</Radio>
            <Radio value="CSV (.csv)">CSV (.csv)</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item label="Data Inclusion Filtering" name="inclusions">
          <Checkbox.Group className="flex flex-col gap-2">
            <Checkbox value="Include Anonymized Logs">Include Anonymized Logs</Checkbox>
            <Checkbox value="Include Trend Line Graphs">Include Trend Line Graphs</Checkbox>
          </Checkbox.Group>
        </Form.Item>
        <Button block htmlType="submit" type="primary">
          GENERATE REPORT
        </Button>
      </Form>
    </ModuleCard>
  )
}
