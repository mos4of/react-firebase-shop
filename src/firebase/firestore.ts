import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { db } from './config';
import type { CartItem, FavoriteItem, Order } from '../types';

function requireDb() {
  if (!db) throw new Error('Firebase не налаштовано');
  return db;
}

export interface UserData {
  cart: CartItem[];
  favorites: FavoriteItem[];
}

export async function loadUserData(uid: string): Promise<UserData | null> {
  const snapshot = await getDoc(doc(requireDb(), 'users', uid));
  if (!snapshot.exists()) return null;

  const data = snapshot.data();
  return {
    cart: Array.isArray(data.cart) ? (data.cart as CartItem[]) : [],
    favorites: Array.isArray(data.favorites) ? (data.favorites as FavoriteItem[]) : [],
  };
}

export async function saveUserData(uid: string, data: UserData): Promise<void> {
  await setDoc(
    doc(requireDb(), 'users', uid),
    { ...data, updatedAt: serverTimestamp() },
    { merge: true },
  );
}

export async function createOrder(uid: string, items: CartItem[], total: number): Promise<string> {
  const ref = await addDoc(collection(requireDb(), 'orders'), {
    userId: uid,
    items,
    total,
    status: 'new',
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function fetchOrders(uid: string): Promise<Order[]> {
  const ordersQuery = query(collection(requireDb(), 'orders'), where('userId', '==', uid));
  const snapshot = await getDocs(ordersQuery);

  const orders = snapshot.docs.map((orderDoc) => {
    const data = orderDoc.data();
    const createdAt = data.createdAt as Timestamp | null | undefined;
    return {
      id: orderDoc.id,
      items: (data.items ?? []) as CartItem[],
      total: Number(data.total ?? 0),
      status: String(data.status ?? 'new'),
      createdAt: createdAt ? createdAt.toDate() : null,
    };
  });

  return orders.sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
}
