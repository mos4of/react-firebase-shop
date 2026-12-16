import { useEffect, useState } from 'react';
import { isFirebaseConfigured } from '../firebase/config';
import { loadUserData, saveUserData } from '../firebase/firestore';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { mergeCart } from '../store/cartSlice';
import { mergeFavorites } from '../store/favoritesSlice';

export function useFirestoreSync() {
  const dispatch = useAppDispatch();
  const uid = useAppSelector((state) => state.auth.user?.uid ?? null);
  const cart = useAppSelector((state) => state.cart.items);
  const favorites = useAppSelector((state) => state.favorites.items);
  const [syncedUid, setSyncedUid] = useState<string | null>(null);

  useEffect(() => {
    setSyncedUid(null);
    if (!uid || !isFirebaseConfigured) return;

    let cancelled = false;
    loadUserData(uid)
      .then((data) => {
        if (cancelled) return;
        if (data) {
          dispatch(mergeCart(data.cart));
          dispatch(mergeFavorites(data.favorites));
        }
        setSyncedUid(uid);
      })
      .catch((error: unknown) => {
        console.error('Не вдалося завантажити дані користувача', error);
      });

    return () => {
      cancelled = true;
    };
  }, [uid, dispatch]);

  useEffect(() => {
    if (!uid || syncedUid !== uid) return;

    const timer = window.setTimeout(() => {
      saveUserData(uid, { cart, favorites }).catch((error: unknown) =>
        console.error('Не вдалося зберегти дані користувача', error),
      );
    }, 600);

    return () => window.clearTimeout(timer);
  }, [uid, syncedUid, cart, favorites]);
}
