import { Button, Checkbox, Form, Input, InputNumber, Radio, Select, Table, Typography, message } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { ModuleCard } from '../components/ModuleCard'
import { donors } from '../data/mockData'
import { createDonationId } from '../services/donationStorage'
import type { Donation, DonationType } from '../types'

const pesoFormatter = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  minimumFractionDigits: 2,
})

interface DonationFormValues {
  donorId: number
  donationType: DonationType
  amount: number
  designationFund: string
  donationDesc?: string
  anonymousPublicPost: boolean
}

interface DonationsPageProps {
  donationRecords: Donation[]
  onDonationCreate: (donation: Donation) => void
}

const initialDonationValues: DonationFormValues = {
  donorId: 1,
  donationType: 'Monetary',
  amount: 1250500,
  designationFund: 'Child Sponsorship Fund',
  donationDesc: 'Resource contribution',
  anonymousPublicPost: false,
}

const donationColumns: ColumnsType<Donation> = [
  {
    title: 'Date',
    dataIndex: 'donationDate',
    key: 'donationDate',
    width: 112,
  },
  {
    title: 'Donor',
    dataIndex: 'donorId',
    key: 'donorId',
    render: (donorId: number, record) => {
      if (record.anonymousPublicPost) {
        return 'Anonymous'
      }

      return donors.find((donor) => donor.donorId === donorId)?.donorName ?? 'Unknown donor'
    },
  },
  {
    title: 'Type',
    dataIndex: 'donationType',
    key: 'donationType',
  },
  {
    title: 'Value',
    dataIndex: 'donationValue',
    key: 'donationValue',
    align: 'right',
    render: (value: number) => pesoFormatter.format(value),
  },
]

export function DonationsPage({ donationRecords, onDonationCreate }: DonationsPageProps) {
  const [form] = Form.useForm<DonationFormValues>()

  const handleSubmit = (values: DonationFormValues) => {
    const selectedDonor = donors.find((donor) => donor.donorId === values.donorId)
    const today = new Date().toISOString().slice(0, 10)

    const donation: Donation = {
      donationId: createDonationId(donationRecords),
      donorId: values.donorId,
      stakeholderId: selectedDonor?.stakeholderId ?? values.donorId,
      donationDate: today,
      donationType: values.donationType,
      donationDesc: values.donationDesc?.trim() || undefined,
      donationValue: values.amount,
      designationFund: values.designationFund,
      anonymousPublicPost: values.anonymousPublicPost,
      dateAdded: today,
    }

    onDonationCreate(donation)
    form.resetFields()
    message.success('Donation recorded in local storage.')
  }

  return (
    <ModuleCard eyebrow="Donations Module" maxWidth="max-w-5xl" title="Record Resource Contribution">
      <Form
        form={form}
        initialValues={initialDonationValues}
        layout="vertical"
        onFinish={handleSubmit}
      >
        <Form.Item label="Donor Reference" name="donorId" rules={[{ required: true, message: 'Select a donor.' }]}>
          <Select options={donors.map((donor) => ({ value: donor.donorId, label: donor.donorName }))} />
        </Form.Item>
        <Form.Item label="Donation Type" name="donationType" rules={[{ required: true, message: 'Select a donation type.' }]}>
          <Radio.Group>
            <Radio value="Monetary">Monetary</Radio>
            <Radio value="In-Kind Items">In-Kind Items</Radio>
            <Radio value="Service / Hours">Service / Hours</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item
          label="Amount / Value"
          name="amount"
          rules={[
            { required: true, message: 'Enter an amount or estimated value.' },
            { type: 'number', min: 1, message: 'Amount must be greater than zero.' },
          ]}
        >
          <InputNumber
            className="w-full"
            min={0}
            prefix="PHP"
            precision={2}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          />
        </Form.Item>
        <Form.Item label="Designation Fund" name="designationFund" rules={[{ required: true, message: 'Select a fund.' }]}>
          <Select
            options={[
              { value: 'Child Sponsorship Fund', label: 'Child Sponsorship Fund' },
              { value: 'Education & Training Fund', label: 'Education & Training Fund' },
              { value: 'Community Outreach Resource', label: 'Community Outreach Resource' },
              { value: 'General Operations', label: 'General Operations' },
            ]}
          />
        </Form.Item>
        <Form.Item label="Description" name="donationDesc">
          <Input.TextArea maxLength={160} rows={3} showCount />
        </Form.Item>
        <Form.Item name="anonymousPublicPost" valuePropName="checked">
          <Checkbox>Post to Public Dashboard Anonymously</Checkbox>
        </Form.Item>
        <Button block htmlType="submit" type="primary">
          RECORD DONATION
        </Button>
      </Form>

      <div className="mt-8">
        <Typography.Title level={4} className="m-0 mb-3 text-[16px] text-[#0E2738]">
          Saved Donation Records
        </Typography.Title>
        <Table
          columns={donationColumns}
          dataSource={donationRecords}
          pagination={{ pageSize: 5 }}
          rowKey="donationId"
          scroll={{ x: 560 }}
          size="small"
        />
      </div>
    </ModuleCard>
  )
}
