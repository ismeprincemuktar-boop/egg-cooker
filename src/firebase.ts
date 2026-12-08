import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDocFromServer,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { OrderRecord } from './types';

const app = initializeApp(firebaseConfig);

// Pass firestoreDatabaseId explicitly per project provisioning config
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const FIREBASE_PROJECT_ID = firebaseConfig.projectId;
export const BOOTSTRAPPED_ADMIN_EMAIL = 'ismeprincemuktar@gmail.com';
export const ORDER_STATUS_OPTIONS = [
  'Pending',
  'Confirmed',
  'Dispatched',
  'Delivered',
  'Cancelled',
] as const;

export type OrderStatus = (typeof ORDER_STATUS_OPTIONS)[number];

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

function clampString(val: unknown, maxLen: number, fallback = ''): string {
  const str = String(val ?? fallback).trim();
  return str.slice(0, maxLen) || fallback;
}

export function sanitizeOrderId(rawId: string): string {
  const cleaned = rawId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  return cleaned.length >= 3 ? cleaned : `EGG-${Date.now()}`;
}

export async function saveOrderToFirestore(record: OrderRecord): Promise<void> {
  const orderId = sanitizeOrderId(record.id);
  const path = `orders/${orderId}`;
  const qtyNum = Math.min(100, Math.max(1, Number(record.quantity) || 1));
  const numericTotal = Math.min(
    100000000,
    Math.max(0, Number(String(record.totalAmount).replace(/[^0-9.]/g, '')) || 0)
  );

  const phoneClean = clampString(record.phone, 30);
  const payload = {
    id: orderId,
    timestamp: clampString(record.timestamp, 80, new Date().toLocaleString()),
    name: clampString(record.name, 120, 'Customer'),
    phone: phoneClean.length >= 6 ? phoneClean : '0000000000',
    whatsapp: clampString(record.whatsapp || phoneClean, 30),
    email: clampString(record.email || '', 120),
    address: clampString(record.address, 400, 'Not provided'),
    state: clampString(record.state, 60, 'Lagos'),
    city: clampString(record.city, 100, 'Not provided'),
    quantity: qtyNum,
    packageTitle: clampString(record.packageTitle, 100, '1 Egg Cooker'),
    totalAmount: clampString(record.totalAmount, 40, '₦45,000'),
    numericTotal,
    orderBump: Boolean(record.orderBump),
    orderBumpItem: clampString(record.orderBumpItem || '', 120),
    status: 'Pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'orders', orderId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateOrderStatusInFirestore(
  orderId: string,
  status: OrderStatus
): Promise<void> {
  const safeId = sanitizeOrderId(orderId);
  const path = `orders/${safeId}`;
  try {
    await updateDoc(doc(db, 'orders', safeId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteOrderFromFirestore(orderId: string): Promise<void> {
  const safeId = sanitizeOrderId(orderId);
  const path = `orders/${safeId}`;
  try {
    await deleteDoc(doc(db, 'orders', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
