import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/config';
import { useAppDispatch } from '../store/hooks';
import { setUser } from '../store/authSlice';

export function useAuthListener() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!auth) {
      dispatch(setUser(null));
      return;
    }

    return onAuthStateChanged(auth, (firebaseUser) => {
      dispatch(
        setUser(
          firebaseUser
            ? {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                displayName: firebaseUser.displayName,
              }
            : null,
        ),
      );
    });
  }, [dispatch]);
}
