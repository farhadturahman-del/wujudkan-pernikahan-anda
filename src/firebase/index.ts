import { useFirebase, useFirebaseApp, useAuth, useFirestore, FirebaseProvider } from './provider';
import { FirebaseClientProvider } from './client-provider';
import { app } from './config';

// This is a re-export of the app object, initialized in config.
// This is to avoid direct imports from config.ts, which can cause issues with server/client components.
const firebaseApp = app;


export {
    FirebaseProvider,
    FirebaseClientProvider,
    useFirebase,
    useFirebaseApp,
    useAuth,
    useFirestore,
    firebaseApp
};
