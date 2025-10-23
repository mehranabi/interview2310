import { getFirestore } from 'firebase-admin/firestore'
import { getApps, getApp, initializeApp } from 'firebase-admin/app'

export const adminApp = getApps().length ? getApp() : initializeApp()
export const adminDb = getFirestore(adminApp)
