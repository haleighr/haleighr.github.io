import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { firebaseConfig } from './config.js'

export const db = getFirestore(initializeApp(firebaseConfig))
