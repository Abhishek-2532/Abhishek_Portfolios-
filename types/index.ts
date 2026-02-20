// Type definitions for the portfolio

export interface SocialLink {
    name: string;
    url: string;
    icon: string;
}

export interface Skill {
    name: string;
    category: 'Programming' | 'Technologies' | 'Tools' | 'Hardware/IoT';
    proficiency: number; // 0-100
    icon?: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    technologies: string[];
    role: string;
    githubUrl?: string;
    liveUrl?: string;
    imageUrl: string;
    screenshots: string[];
    category: string;
    learnings: string[];
    featured: boolean;
    createdAt: Date;
}

export interface Experience {
    id: string;
    type: 'internship' | 'school' | 'workshop' | 'lecture';
    title: string;
    organization: string;
    mentor?: string;
    speaker?: string;
    duration: {
        start: Date;
        end?: Date;
    };
    description: string;
    topics: string[];
    tools?: string[];
    achievements?: string[];
    skills?: string[];
    certificateUrl?: string;
    location?: string;
}

export interface Education {
    degree: string;
    institution: string;
    duration: {
        start: string;
        end?: string;
    };
    gpa?: string;
    description: string;
    location: string;
}

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    author: string;
    publishDate: Date;
    tags: string[];
    category: string;
    featuredImage: string;
    readingTime: number; // in minutes
    views?: number;
}

export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
    timestamp: Date;
}

export interface PersonalInfo {
    name: string;
    title: string;
    bio: string;
    email: string;
    phone?: string;
    location: string;
    profileImage: string;
    resumeUrl: string;
    researchInterests: string[];
    careerGoals: string[];
}
