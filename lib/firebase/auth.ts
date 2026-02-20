import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    User
} from 'firebase/auth';
import { auth } from './config';

export const loginWithEmail = async (email: string, password: string): Promise<User | null> => {
    if (typeof window === 'undefined') return null;

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error) {
        console.error('Error logging in:', error);
        return null;
    }
};

export const logout = async (): Promise<boolean> => {
    if (typeof window === 'undefined') return false;

    try {
        await signOut(auth);
        return true;
    } catch (error) {
        console.error('Error logging out:', error);
        return false;
    }
};

export const onAuthChanged = (callback: (user: User | null) => void) => {
    if (typeof window === 'undefined') return () => { };
    return onAuthStateChanged(auth, callback);
};
