'use client';
import { ReactNode, useEffect, useState } from 'react';
import { FirebaseProvider } from './provider';
import { Auth, getAuth } from 'firebase/auth';
import { app } from './config';

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
    const [auth, setAuth] = useState<Auth | undefined>(undefined);

    useEffect(() => {
        const authInstance = getAuth(app);
        setAuth(authInstance);
    }, []);

    if (!auth) {
        return null;
    }

    return <FirebaseProvider>{children}</FirebaseProvider>;
}
