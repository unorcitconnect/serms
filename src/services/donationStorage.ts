import { donations as seedDonations } from '../data/mockData'
import type { Donation } from '../types'

const DONATION_STORAGE_KEY = 'serms.donations'

function isDonation(value: unknown): value is Donation {
  if (!value || typeof value !== 'object') {
    return false
  }

  const record = value as Partial<Donation>
  return (
    typeof record.donationId === 'number' &&
    typeof record.donorId === 'number' &&
    typeof record.stakeholderId === 'number' &&
    typeof record.donationDate === 'string' &&
    typeof record.donationType === 'string' &&
    typeof record.donationValue === 'number' &&
    typeof record.designationFund === 'string' &&
    typeof record.anonymousPublicPost === 'boolean' &&
    typeof record.dateAdded === 'string'
  )
}

function persistDonationRecords(records: Donation[]) {
  localStorage.setItem(DONATION_STORAGE_KEY, JSON.stringify(records))
}

export function loadDonationRecords(): Donation[] {
  const storedValue = localStorage.getItem(DONATION_STORAGE_KEY)

  if (!storedValue) {
    persistDonationRecords(seedDonations)
    return seedDonations
  }

  try {
    const parsedValue: unknown = JSON.parse(storedValue)

    if (Array.isArray(parsedValue) && parsedValue.every(isDonation)) {
      return parsedValue
    }
  } catch {
    // Fall through to restore a valid local seed.
  }

  persistDonationRecords(seedDonations)
  return seedDonations
}

export function addDonationRecord(record: Donation): Donation[] {
  const nextRecords = [record, ...loadDonationRecords()]
  persistDonationRecords(nextRecords)
  return nextRecords
}

export function createDonationId(records: Donation[]) {
  const maxId = records.reduce((currentMax, record) => Math.max(currentMax, record.donationId), 0)
  return maxId + 1
}
