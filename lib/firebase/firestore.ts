import {
    collection,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    query,
    where,
    orderBy,
    limit,
    DocumentData,
    QueryConstraint
} from 'firebase/firestore';
import { db } from './config';
import { Project, Experience, BlogPost, ContactFormData } from '@/types';

// Projects
export const getProjects = async (featured?: boolean): Promise<Project[]> => {
    if (typeof window === 'undefined') return [];

    try {
        const constraints: QueryConstraint[] = [orderBy('createdAt', 'desc')];
        if (featured !== undefined) {
            constraints.unshift(where('featured', '==', featured));
        }

        const q = query(collection(db, 'projects'), ...constraints);
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date(),
        })) as Project[];
    } catch (error) {
        console.error('Error fetching projects:', error);
        return [];
    }
};

export const getProjectById = async (id: string): Promise<Project | null> => {
    if (typeof window === 'undefined') return null;

    try {
        const docRef = doc(db, 'projects', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return {
                id: docSnap.id,
                ...docSnap.data(),
                createdAt: docSnap.data().createdAt?.toDate() || new Date(),
            } as Project;
        }
        return null;
    } catch (error) {
        console.error('Error fetching project:', error);
        return null;
    }
};

// Experiences
export const getExperiences = async (type?: string): Promise<Experience[]> => {
    if (typeof window === 'undefined') return [];

    try {
        const constraints: QueryConstraint[] = [orderBy('duration.start', 'desc')];
        if (type) {
            constraints.unshift(where('type', '==', type));
        }

        const q = query(collection(db, 'experiences'), ...constraints);
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            duration: {
                start: doc.data().duration?.start?.toDate() || new Date(),
                end: doc.data().duration?.end?.toDate(),
            },
        })) as Experience[];
    } catch (error) {
        console.error('Error fetching experiences:', error);
        return [];
    }
};

// Blog Posts
export const getBlogPosts = async (limitCount?: number): Promise<BlogPost[]> => {
    if (typeof window === 'undefined') return [];

    try {
        const constraints: QueryConstraint[] = [orderBy('publishDate', 'desc')];
        if (limitCount) {
            constraints.push(limit(limitCount));
        }

        const q = query(collection(db, 'blogs'), ...constraints);
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            publishDate: doc.data().publishDate?.toDate() || new Date(),
        })) as BlogPost[];
    } catch (error) {
        console.error('Error fetching blog posts:', error);
        return [];
    }
};

export const getBlogPostBySlug = async (slug: string): Promise<BlogPost | null> => {
    if (typeof window === 'undefined') return null;

    try {
        const q = query(collection(db, 'blogs'), where('slug', '==', slug), limit(1));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            return {
                id: doc.id,
                ...doc.data(),
                publishDate: doc.data().publishDate?.toDate() || new Date(),
            } as BlogPost;
        }
        return null;
    } catch (error) {
        console.error('Error fetching blog post:', error);
        return null;
    }
};

// Contact Form
export const submitContactForm = async (data: Omit<ContactFormData, 'timestamp'>): Promise<boolean> => {
    if (typeof window === 'undefined') return false;

    try {
        await addDoc(collection(db, 'contacts'), {
            ...data,
            timestamp: new Date(),
        });
        return true;
    } catch (error) {
        console.error('Error submitting contact form:', error);
        return false;
    }
};

// Admin functions
export const addProject = async (project: Omit<Project, 'id'>): Promise<string | null> => {
    if (typeof window === 'undefined') return null;

    try {
        const docRef = await addDoc(collection(db, 'projects'), {
            ...project,
            createdAt: new Date(),
        });
        return docRef.id;
    } catch (error) {
        console.error('Error adding project:', error);
        return null;
    }
};

export const updateProject = async (id: string, project: Partial<Project>): Promise<boolean> => {
    if (typeof window === 'undefined') return false;

    try {
        const docRef = doc(db, 'projects', id);
        await updateDoc(docRef, project as DocumentData);
        return true;
    } catch (error) {
        console.error('Error updating project:', error);
        return false;
    }
};

export const deleteProject = async (id: string): Promise<boolean> => {
    if (typeof window === 'undefined') return false;

    try {
        await deleteDoc(doc(db, 'projects', id));
        return true;
    } catch (error) {
        console.error('Error deleting project:', error);
        return false;
    }
};
