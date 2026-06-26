import { Button, DatePicker, Form, Input, Select } from 'antd'
import { ModuleCard } from '../components/ModuleCard'

export function PartnershipsPage() {
  return (
    <ModuleCard
      eyebrow="Partnerships (UNO-R) Module"
      maxWidth="max-w-xl"
      title="Document Partnership Agreement & MOA"
    >
      <Form
        initialValues={{
          projectTitle: 'UNO-R Tech Training & Lab Mapping',
          moaStatus: 'Active (Signed)',
          managingUnit: 'College of Information Technology',
        }}
        layout="vertical"
      >
        <Form.Item label="Project Title / Campaign Name" name="projectTitle" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Memorandum of Agreement (MOA) Status" name="moaStatus">
          <Select
            options={[
              { value: 'Drafting', label: 'Drafting' },
              { value: 'Pending Approval', label: 'Pending Approval' },
              { value: 'Active (Signed)', label: 'Active (Signed)' },
              { value: 'Under Renewal', label: 'Under Renewal' },
            ]}
          />
        </Form.Item>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Form.Item label="Effective Start Date" name="effectiveStartDate">
            <DatePicker className="w-full" />
          </Form.Item>
          <Form.Item label="Expiration Date" name="expirationDate">
            <DatePicker className="w-full" />
          </Form.Item>
        </div>
        <Form.Item label="Primary Managing University Unit" name="managingUnit">
          <Select
            options={[
              { value: 'College of Information Technology', label: 'College of Information Technology' },
              { value: 'College of Engineering', label: 'College of Engineering' },
              { value: 'College of Business & Accountancy', label: 'College of Business & Accountancy' },
              { value: 'University Extension Office', label: 'University Extension Office' },
            ]}
          />
        </Form.Item>
        <Button block htmlType="submit" type="primary">
          SUBMIT AGREEMENT LOG
        </Button>
      </Form>
    </ModuleCard>
  )
}
