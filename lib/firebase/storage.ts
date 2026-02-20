import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './config';

export const uploadFile = async (
    file: File,
    path: string
): Promise<string | null> => {
    if (typeof window === 'undefined') return null;

    try {
        const storageRef = ref(storage, path);
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);
        return downloadURL;
    } catch (error) {
        console.error('Error uploading file:', error);
        return null;
    }
};

export const getFileURL = async (path: string): Promise<string | null> => {
    if (typeof window === 'undefined') return null;

    try {
        const storageRef = ref(storage, path);
        const downloadURL = await getDownloadURL(storageRef);
        return downloadURL;
    } catch (error) {
        console.error('Error getting file URL:', error);
        return null;
    }
};

export const deleteFile = async (path: string): Promise<boolean> => {
    if (typeof window === 'undefined') return false;

    try {
        const storageRef = ref(storage, path);
        await deleteObject(storageRef);
        return true;
    } catch (error) {
        console.error('Error deleting file:', error);
        return false;
    }
};
