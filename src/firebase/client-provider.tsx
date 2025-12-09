'use client';
import { ReactNode, useEffect, useState } from 'react';
import { FirebaseProvider } from './provider';
import { Auth, getAuth, onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import { app } from './config';

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
    const [auth, setAuth] = useState<Auth | undefined>(undefined);

    useEffect(() => {
        const authInstance = getAuth(app);
        setAuth(authInstance);

        const unsubscribe = onAuthStateChanged(authInstance, (user) => {
            if (!user) {
                signInAnonymously(authInstance).catch((error) => {
                    console.error("Anonymous sign-in failed", error);
                });
            }
        });
        
        return () => unsubscribe();
    }, []);

    if (!auth) {
        return null;
    }

    return <FirebaseProvider>{children}</FirebaseProvider>;
}
