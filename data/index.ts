import { SocialLink, Skill } from '@/types';
import {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaEnvelope
} from 'react-icons/fa';

export const socialLinks: SocialLink[] = [
    {
        name: 'GitHub',
        url: 'https://github.com/yourusername',
        icon: 'FaGithub',
    },
    {
        name: 'LinkedIn',
        url: 'https://linkedin.com/in/yourusername',
        icon: 'FaLinkedin',
    },
    {
        name: 'Twitter',
        url: 'https://twitter.com/yourusername',
        icon: 'FaTwitter',
    },
    {
        name: 'Email',
        url: 'mailto:your.email@example.com',
        icon: 'FaEnvelope',
    },
];

export const skills: Skill[] = [
    // Programming
    { name: 'Python', category: 'Programming', proficiency: 90 },
    { name: 'C/C++', category: 'Programming', proficiency: 75 },
    { name: 'JavaScript', category: 'Programming', proficiency: 85 },
    { name: 'SQL', category: 'Programming', proficiency: 70 },

    // Technologies
    { name: 'Machine Learning', category: 'Technologies', proficiency: 80 },
    { name: 'Quantum Computing Basics', category: 'Technologies', proficiency: 70 },
    { name: 'Web Development', category: 'Technologies', proficiency: 85 },
    { name: 'Data Analysis', category: 'Technologies', proficiency: 80 },

    // Tools
    { name: 'Git & GitHub', category: 'Tools', proficiency: 90 },
    { name: 'Jupyter Notebook', category: 'Tools', proficiency: 85 },
    { name: 'Next.js', category: 'Tools', proficiency: 80 },
    { name: 'Flask', category: 'Tools', proficiency: 75 },
    { name: 'Firebase', category: 'Tools', proficiency: 80 },

    // Hardware/IoT
    { name: 'ESP8266', category: 'Hardware/IoT', proficiency: 70 },
    { name: 'Microcontrollers', category: 'Hardware/IoT', proficiency: 65 },
    { name: 'Sensors', category: 'Hardware/IoT', proficiency: 70 },
];
