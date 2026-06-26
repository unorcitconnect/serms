import { Button, Checkbox, Form, Input, Select } from 'antd'
import { ModuleCard } from '../components/ModuleCard'

export function StakeholdersPage() {
  return (
    <ModuleCard eyebrow="Stakeholders Module" title="Add New System Stakeholder">
      <Form
        initialValues={{
          contactFullName: 'B. Alcantara',
          positionTitle: 'Extension Coordinator',
          organizationName: 'University of Negros Occidental-Recoletos (UNO-R)',
          email: 'balcantara@unor.edu.ph',
          role: 'Academic/Outreach Partner',
          status: 'Active',
          goals: ['Technical Literacy Outreach', 'Systems Development (SAD)'],
        }}
        layout="vertical"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Form.Item label="Contact Full Name" name="contactFullName" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Position / Title" name="positionTitle">
            <Input />
          </Form.Item>
        </div>
        <Form.Item label="Organization / University Name" name="organizationName">
          <Input />
        </Form.Item>
        <Form.Item label="Email Address" name="email" rules={[{ required: true, type: 'email' }]}>
          <Input />
        </Form.Item>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Form.Item label="Primary Role / Category" name="role">
            <Select
              options={[
                { value: 'Academic/Outreach Partner', label: 'Academic/Outreach Partner' },
                { value: 'Corporate Sponsor', label: 'Corporate Sponsor' },
                { value: 'Individual Benefactor', label: 'Individual Benefactor' },
                { value: 'Alumni Representative', label: 'Alumni Representative' },
              ]}
            />
          </Form.Item>
          <Form.Item label="Contact Status" name="status">
            <Select
              options={[
                { value: 'Active', label: 'Active' },
                { value: 'Inactive', label: 'Inactive' },
                { value: 'Pending Validation', label: 'Pending Validation' },
              ]}
            />
          </Form.Item>
        </div>
        <Form.Item label="Engagement Goals" name="goals">
          <Checkbox.Group className="grid w-full grid-cols-1 gap-2 rounded-md border border-slate-200 bg-slate-50 p-3 sm:grid-cols-2">
            <Checkbox value="Technical Literacy Outreach">Technical Literacy Outreach</Checkbox>
            <Checkbox value="Resource Sharing">Resource Sharing</Checkbox>
            <Checkbox value="Systems Development (SAD)">Systems Development (SAD)</Checkbox>
            <Checkbox value="Staff Training">Staff Training</Checkbox>
          </Checkbox.Group>
        </Form.Item>
        <Button block htmlType="submit" type="primary">
          ADD STAKEHOLDER
        </Button>
      </Form>
    </ModuleCard>
  )
}
