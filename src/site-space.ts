export interface BaseDocument {
  id: string
  createdAt: string
  updatedAt: string
}

export interface SiteDoc extends BaseDocument {
  name: string
  physicalId: string
  address: {
    country: string
    state: string
    city: string
    zip: string
    address: string
    timezone: string
  }
  snowId?: string
  envoyId?: string
  envoyFlows?: Record<string, string>
}

export type TenantSpaceType = 'data-hall' | 'storage' | 'office'

export interface TenantSpaceDoc extends BaseDocument {
  siteId: string
  tenantId: string
  name: string
  friendlyName: string
  type: TenantSpaceType
}

export type BadgeAccessStatus = 'active' | 'revoked'

export interface BadgePermitDoc extends BaseDocument {
  id: string
  tenantSpaceId: string
  startDate: string
  endDate?: string
}

export interface ChangeHistoryDoc extends BaseDocument {
  id: string
  userId: string
  action: string
  data?: string
}

export interface BadgeAccessDoc extends BaseDocument {
  id: string
  tenantId: string
  requesterId: string
  personnelId: string
  status: BadgeAccessStatus
  number: string
}
