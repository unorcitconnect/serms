import type {
  Donation,
  Donor,
  InventoryAlert,
  Partner,
  PartnershipEvent,
  ProjectAssignment,
  Stakeholder,
  Volunteer,
  VolunteerLog,
} from '../types'

export type DashboardMonth = 'April 2026' | 'May 2026' | 'June 2026'

export const dashboardMonths: DashboardMonth[] = ['June 2026', 'May 2026', 'April 2026']

export const stakeholders: Stakeholder[] = [
  {
    stakeholderId: 1,
    stakeholderType: 'Individual Benefactor',
    stakeholderName: 'A. Corpuz',
    organizationName: 'Home of Hope Benefactor Network',
    contactPerson: 'A. Corpuz',
    positionTitle: 'Private Sponsor',
    email: 'acorpuz@example.com',
    contactNo: '+63 917 120 4500',
    address: 'Bacolod City',
    status: 'Active',
    engagementGoals: ['Resource Sharing'],
    dateAdded: '2026-01-15',
  },
  {
    stakeholderId: 2,
    stakeholderType: 'Academic/Outreach Partner',
    stakeholderName: 'B. Alcantara',
    organizationName: 'University of Negros Occidental-Recoletos (UNO-R)',
    contactPerson: 'B. Alcantara',
    positionTitle: 'Extension Coordinator',
    email: 'balcantara@unor.edu.ph',
    contactNo: '+63 917 555 0190',
    address: 'UNO-R, Bacolod City',
    status: 'Active',
    engagementGoals: ['Technical Literacy Outreach', 'Systems Development (SAD)'],
    dateAdded: '2026-02-02',
  },
  {
    stakeholderId: 3,
    stakeholderType: 'Corporate Sponsor',
    stakeholderName: 'Anonymous Corporate Sponsor',
    organizationName: 'Corporate Giving Desk',
    contactPerson: 'Donor Relations Office',
    email: 'giving@example.org',
    status: 'Pending Validation',
    engagementGoals: ['Resource Sharing', 'Staff Training'],
    dateAdded: '2026-05-18',
  },
]

export const donors: Donor[] = [
  {
    donorId: 1,
    stakeholderId: 1,
    donorName: 'A. Corpuz',
    donorAddress: 'Bacolod City',
    donorContactNo: '+63 917 120 4500',
    donorEmail: 'acorpuz@example.com',
    dateAdded: '2026-01-15',
  },
  {
    donorId: 2,
    stakeholderId: 2,
    donorName: 'B. Alcantara',
    donorAddress: 'UNO-R, Bacolod City',
    donorContactNo: '+63 917 555 0190',
    donorEmail: 'balcantara@unor.edu.ph',
    dateAdded: '2026-02-02',
  },
  {
    donorId: 3,
    stakeholderId: 3,
    donorName: 'Anonymous Corporate Sponsor',
    donorEmail: 'giving@example.org',
    dateAdded: '2026-05-18',
  },
]

export const donations: Donation[] = [
  {
    donationId: 1,
    donorId: 1,
    stakeholderId: 1,
    projectId: 1,
    donationDate: '2026-06-02',
    donationType: 'Monetary',
    donationDesc: 'Child sponsorship drive',
    donationValue: 150000,
    designationFund: 'Child Sponsorship Fund',
    anonymousPublicPost: false,
    dateAdded: '2026-06-02',
  },
  {
    donationId: 2,
    donorId: 2,
    stakeholderId: 2,
    projectId: 1,
    donationDate: '2026-06-08',
    donationType: 'Service / Hours',
    donationDesc: 'Training support and facilitation',
    donationValue: 120000,
    designationFund: 'Education & Training Fund',
    anonymousPublicPost: false,
    dateAdded: '2026-06-08',
  },
  {
    donationId: 3,
    donorId: 1,
    stakeholderId: 1,
    projectId: 2,
    donationDate: '2026-06-12',
    donationType: 'Monetary',
    donationDesc: 'General operations assistance',
    donationValue: 120000,
    designationFund: 'General Operations',
    anonymousPublicPost: false,
    dateAdded: '2026-06-12',
  },
  {
    donationId: 4,
    donorId: 2,
    stakeholderId: 2,
    projectId: 1,
    donationDate: '2026-06-16',
    donationType: 'In-Kind Items',
    donationDesc: 'Learning materials and lab items',
    donationValue: 120000,
    designationFund: 'Community Outreach Resource',
    anonymousPublicPost: false,
    dateAdded: '2026-06-16',
  },
  {
    donationId: 5,
    donorId: 3,
    stakeholderId: 3,
    projectId: 2,
    donationDate: '2026-06-20',
    donationType: 'Monetary',
    donationDesc: 'Anonymous public feed contribution',
    donationValue: 740500,
    designationFund: 'Child Sponsorship Fund',
    anonymousPublicPost: true,
    dateAdded: '2026-06-20',
  },
]

export const partners: Partner[] = [
  {
    partnerId: 1,
    stakeholderId: 2,
    partnerName: 'University of Negros Occidental-Recoletos (UNO-R)',
    partnerType: 'Academic/Outreach Partner',
    contactPerson: 'B. Alcantara',
    contactNo: '+63 917 555 0190',
    email: 'balcantara@unor.edu.ph',
    address: 'UNO-R, Bacolod City',
    moaStatus: 'Active (Signed)',
    effectiveStartDate: '2026-06-15',
    expirationDate: '2027-06-15',
    managingUnit: 'College of Information Technology',
    dateAdded: '2026-06-15',
  },
]

export const assignments: ProjectAssignment[] = [
  {
    assignId: 1,
    donationId: 2,
    projectTitle: 'UNO-R Tech Training & Lab Mapping',
    assignedDate: '2026-06-15',
    status: 'Assigned',
    notes: 'Lab mapping and staff orientation',
    dateAdded: '2026-06-15',
  },
]

export const volunteers: Volunteer[] = [
  {
    volunteerId: 1,
    stakeholderId: 2,
    partnerId: 1,
    volunteerName: 'UNO-R Extension Volunteer',
    contactNo: '+63 917 555 0191',
    email: 'volunteer@unor.edu.ph',
    skills: 'Training, systems mapping',
    status: 'Active',
    dateAdded: '2026-06-15',
  },
]

export const volunteerLogs: VolunteerLog[] = [
  {
    logId: 1,
    volunteerId: 1,
    partnerId: 1,
    assignmentId: 1,
    serviceDate: '2026-06-18',
    hoursRendered: 7.5,
    activityTask: 'Technical literacy training',
    remarks: 'Initial training completed',
    dateAdded: '2026-06-18',
  },
]

export const inventoryAlerts: InventoryAlert[] = [
  { id: 1, title: 'Critical Inventory Alerts', detail: '10 inventory list', severity: 'warning' },
  { id: 2, title: 'UND-R Tech Training', detail: '12 inventory list', severity: 'critical' },
  { id: 3, title: 'Critical Inventory Alerts', detail: '10 inventory list', severity: 'warning' },
  { id: 4, title: 'Critical Inventory Alerts', detail: '10 inventory list', severity: 'warning' },
]

export const partnershipEvents: PartnershipEvent[] = [
  {
    id: 1,
    title: 'UND-R Tech Training',
    dateLabel: 'June 11',
    timeLabel: 'Yesterday - 7:30 PM',
  },
]

export const donationTrend = [
  { month: 'January', donation: 500000, outreach: 1200000 },
  { month: 'February', donation: 1150000, outreach: 520000 },
  { month: 'March', donation: 1180000, outreach: 930000 },
  { month: 'April', donation: 1980000, outreach: 780000 },
  { month: 'May', donation: 900000, outreach: 2050000 },
  { month: 'June', donation: 2180000, outreach: 1050000 },
]

export const donationBreakdown = [
  { label: 'Donation', value: 28, color: '#2658C4' },
  { label: 'Ekatotis', value: 35, color: '#3198D5' },
  { label: 'Donation', value: 22, color: '#24A564' },
  { label: 'Others', value: 15, color: '#F2A12B' },
]

export const dashboardMockByMonth: Record<
  DashboardMonth,
  {
    activeStakeholders: number
    activePartnerships: number
    inventoryStatus: number
    engagementPercent: number
    trend: typeof donationTrend
    breakdown: typeof donationBreakdown
    recentDonations: Donation[]
    inventoryAlerts: InventoryAlert[]
    partnershipEvent: PartnershipEvent
  }
> = {
  'June 2026': {
    activeStakeholders: 145,
    activePartnerships: 8,
    inventoryStatus: 430,
    engagementPercent: 93,
    trend: donationTrend,
    breakdown: donationBreakdown,
    recentDonations: donations.slice(0, 4),
    inventoryAlerts,
    partnershipEvent: partnershipEvents[0],
  },
  'May 2026': {
    activeStakeholders: 132,
    activePartnerships: 7,
    inventoryStatus: 386,
    engagementPercent: 86,
    trend: [
      { month: 'December', donation: 420000, outreach: 760000 },
      { month: 'January', donation: 680000, outreach: 940000 },
      { month: 'February', donation: 880000, outreach: 610000 },
      { month: 'March', donation: 1030000, outreach: 1220000 },
      { month: 'April', donation: 710000, outreach: 1640000 },
      { month: 'May', donation: 1540000, outreach: 980000 },
    ],
    breakdown: [
      { label: 'Monetary', value: 42, color: '#2658C4' },
      { label: 'In-Kind', value: 27, color: '#3198D5' },
      { label: 'Service', value: 19, color: '#24A564' },
      { label: 'Others', value: 12, color: '#F2A12B' },
    ],
    recentDonations: [
      { ...donations[1], donationId: 21, donationDate: '2026-05-04', donationValue: 98000 },
      { ...donations[0], donationId: 22, donationDate: '2026-05-11', donationValue: 210000 },
      { ...donations[3], donationId: 23, donationDate: '2026-05-18', donationValue: 86000 },
      { ...donations[4], donationId: 24, donationDate: '2026-05-25', donationValue: 312000 },
    ],
    inventoryAlerts: [
      { id: 11, title: 'Food Supplies', detail: '8 items below threshold', severity: 'critical' },
      { id: 12, title: 'Learning Kits', detail: '14 inventory list', severity: 'warning' },
      { id: 13, title: 'Medical Supplies', detail: '6 inventory list', severity: 'warning' },
    ],
    partnershipEvent: {
      id: 11,
      title: 'UNO-R Outreach Review',
      dateLabel: 'May 18',
      timeLabel: 'Monday - 2:00 PM',
    },
  },
  'April 2026': {
    activeStakeholders: 118,
    activePartnerships: 6,
    inventoryStatus: 351,
    engagementPercent: 78,
    trend: [
      { month: 'November', donation: 390000, outreach: 520000 },
      { month: 'December', donation: 620000, outreach: 690000 },
      { month: 'January', donation: 550000, outreach: 880000 },
      { month: 'February', donation: 930000, outreach: 740000 },
      { month: 'March', donation: 1240000, outreach: 1090000 },
      { month: 'April', donation: 1160000, outreach: 820000 },
    ],
    breakdown: [
      { label: 'Monetary', value: 36, color: '#2658C4' },
      { label: 'In-Kind', value: 33, color: '#3198D5' },
      { label: 'Service', value: 21, color: '#24A564' },
      { label: 'Others', value: 10, color: '#F2A12B' },
    ],
    recentDonations: [
      { ...donations[0], donationId: 31, donationDate: '2026-04-03', donationValue: 175000 },
      { ...donations[2], donationId: 32, donationDate: '2026-04-10', donationValue: 94000 },
      { ...donations[1], donationId: 33, donationDate: '2026-04-19', donationValue: 132000 },
      { ...donations[3], donationId: 34, donationDate: '2026-04-27', donationValue: 76000 },
    ],
    inventoryAlerts: [
      { id: 21, title: 'Dormitory Essentials', detail: '11 inventory list', severity: 'warning' },
      { id: 22, title: 'Training Materials', detail: '5 items below threshold', severity: 'critical' },
      { id: 23, title: 'Pantry Items', detail: '9 inventory list', severity: 'warning' },
    ],
    partnershipEvent: {
      id: 21,
      title: 'Partner Planning Session',
      dateLabel: 'April 24',
      timeLabel: 'Friday - 10:30 AM',
    },
  },
}
