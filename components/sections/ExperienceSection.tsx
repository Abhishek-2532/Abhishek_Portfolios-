'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Timeline from '@/components/ui/Timeline';
import { getExperiences } from '@/lib/firebase/firestore';
import { Experience } from '@/types';

export default function ExperienceSection() {
    const [activeTab, setActiveTab] = useState<'internship' | 'school' | 'workshop' | 'lecture'>('internship');
    const [experiences, setExperiences] = useState<Record<string, Experience[]>>({
        internship: [],
        school: [],
        workshop: [],
        lecture: [],
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExperiences = async () => {
            const all = await getExperiences();

            const grouped = {
                internship: all.filter(e => e.type === 'internship'),
                school: all.filter(e => e.type === 'school'),
                workshop: all.filter(e => e.type === 'workshop'),
                lecture: all.filter(e => e.type === 'lecture'),
            };

            setExperiences(grouped);
            setLoading(false);
        };

        fetchExperiences();
    }, []);

    const tabs = [
        { id: 'internship', label: 'Internships' },
        { id: 'school', label: 'Summer/Winter Schools' },
        { id: 'workshop', label: 'Workshops' },
        { id: 'lecture', label: 'Online Lectures' },
    ] as const;

    return (
        <section id="experience" className="section-padding bg-white dark:bg-dark-950">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        My <span className="gradient-text">Experience</span>
                    </h2>
                    <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
                        Academic and professional experiences that shaped my journey
                    </p>
                </motion.div>

                {/* Tabs */}
                <div className="flex justify-center mb-12">
                    <div className="inline-flex bg-dark-100 dark:bg-dark-900 rounded-lg p-1 gap-1 flex-wrap">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${activeTab === tab.id
                                        ? 'bg-gradient-to-r from-quantum-500 to-purple-500 text-white shadow-lg'
                                        : 'text-dark-700 dark:text-dark-300 hover:bg-dark-200 dark:hover:bg-dark-800'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="w-12 h-12 border-4 border-quantum-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : experiences[activeTab].length > 0 ? (
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Timeline experiences={experiences[activeTab]} />
                    </motion.div>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-dark-600 dark:text-dark-400 text-lg">
                            No {activeTab} experiences available yet.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
