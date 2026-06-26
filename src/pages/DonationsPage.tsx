import { Button, Checkbox, Form, InputNumber, Radio, Select } from 'antd'
import { ModuleCard } from '../components/ModuleCard'
import { donors } from '../data/mockData'

export function DonationsPage() {
  return (
    <ModuleCard eyebrow="Donations Module" maxWidth="max-w-xl" title="Record Resource Contribution">
      <Form
        initialValues={{
          donorId: 1,
          donationType: 'Monetary',
          amount: 1250500,
          designationFund: 'Child Sponsorship Fund',
          anonymousPublicPost: false,
        }}
        layout="vertical"
      >
        <Form.Item label="Donor Reference" name="donorId">
          <Select options={donors.map((donor) => ({ value: donor.donorId, label: donor.donorName }))} />
        </Form.Item>
        <Form.Item label="Donation Type" name="donationType">
          <Radio.Group>
            <Radio value="Monetary">Monetary</Radio>
            <Radio value="In-Kind Items">In-Kind Items</Radio>
            <Radio value="Service / Hours">Service / Hours</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item label="Amount / Value" name="amount">
          <InputNumber
            className="w-full"
            min={0}
            prefix="PHP"
            precision={2}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          />
        </Form.Item>
        <Form.Item label="Designation Fund" name="designationFund">
          <Select
            options={[
              { value: 'Child Sponsorship Fund', label: 'Child Sponsorship Fund' },
              { value: 'Education & Training Fund', label: 'Education & Training Fund' },
              { value: 'Community Outreach Resource', label: 'Community Outreach Resource' },
              { value: 'General Operations', label: 'General Operations' },
            ]}
          />
        </Form.Item>
        <Form.Item name="anonymousPublicPost" valuePropName="checked">
          <Checkbox>Post to Public Dashboard Anonymously</Checkbox>
        </Form.Item>
        <Button block htmlType="submit" type="primary">
          RECORD DONATION
        </Button>
      </Form>
    </ModuleCard>
  )
}
