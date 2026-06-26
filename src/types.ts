export type StakeholderStatus = 'Active' | 'Inactive' | 'Pending Validation'

export type DonationType = 'Monetary' | 'In-Kind Items' | 'Service / Hours'

export type MoaStatus = 'Drafting' | 'Pending Approval' | 'Active (Signed)' | 'Under Renewal'

export interface Stakeholder {
  stakeholderId: number
  stakeholderType: string
  stakeholderName: string
  organizationName?: string
  contactPerson?: string
  positionTitle?: string
  email?: string
  contactNo?: string
  address?: string
  notes?: string
  status: StakeholderStatus
  engagementGoals: string[]
  dateAdded: string
}

export interface Donor {
  donorId: number
  stakeholderId: number
  donorName: string
  donorAddress?: string
  donorContactNo?: string
  donorEmail?: string
  dateAdded: string
}

export interface Donation {
  donationId: number
  donorId: number
  stakeholderId: number
  projectId?: number
  donationDate: string
  donationType: DonationType
  donationDesc?: string
  donationValue: number
  designationFund: string
  anonymousPublicPost: boolean
  dateAdded: string
}

export interface Partner {
  partnerId: number
  stakeholderId: number
  partnerName: string
  partnerType?: string
  contactPerson?: string
  contactNo?: string
  email?: string
  address?: string
  moaStatus: MoaStatus
  effectiveStartDate: string
  expirationDate: string
  managingUnit: string
  dateAdded: string
}

export interface ProjectAssignment {
  assignId: number
  donationId: number
  projectTitle: string
  assignedDate: string
  status: string
  notes?: string
  dateAdded: string
}

export interface Volunteer {
  volunteerId: number
  stakeholderId: number
  partnerId: number
  volunteerName: string
  birthDate?: string
  contactNo?: string
  email?: string
  address?: string
  skills?: string
  status: 'Active' | 'Inactive'
  dateAdded: string
}

export interface VolunteerLog {
  logId: number
  volunteerId: number
  partnerId: number
  assignmentId: number
  serviceDate: string
  hoursRendered?: number
  activityTask?: string
  remarks?: string
  dateAdded: string
}

export interface InventoryAlert {
  id: number
  title: string
  detail: string
  severity: 'warning' | 'critical'
}

export interface PartnershipEvent {
  id: number
  title: string
  dateLabel: string
  timeLabel: string
}
