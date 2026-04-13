export interface User {
  id: string
  email: string
  name: string
}

export type ComparisonVerdict =
  | 'FIRST'
  | 'IMPROVED'
  | 'WORSENED'
  | 'UNCHANGED'
  | 'CLASS_CHANGE'

export interface Session {
  id: string
  userId: string
  title: string
  createdAt: string
}

export interface Entry {
  id: string
  sessionId: string
  sequenceNo: number
  imagePath: string
  detectedClass: string
  detectedSubclass: string
  severityLevel: number
  descriptionSnapshot: string
  comparisonVerdict: ComparisonVerdict
  comparisonText: string
  previousEntryId: string | null
  createdAt: string
}

export interface SessionDetail extends Session {
  entries: Entry[]
}

export interface SignupPayload {
  email: string
  password: string
  name: string
}
