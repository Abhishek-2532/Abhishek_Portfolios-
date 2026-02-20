'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '@/components/ui/ProjectCard';
import { getProjects } from '@/lib/firebase/firestore';
import { Project } from '@/types';
import { FiFilter } from 'react-icons/fi';

export default function ProjectsSection() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [categories, setCategories] = useState<string[]>(['All']);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            const data = await getProjects();
            setProjects(data);
            setFilteredProjects(data);

            // Extract unique categories
            const uniqueCategories = ['All', ...Array.from(new Set(data.map(p => p.category)))];
            setCategories(uniqueCategories);
            setLoading(false);
        };

        fetchProjects();
    }, []);

    useEffect(() => {
        if (selectedCategory === 'All') {
            setFilteredProjects(projects);
        } else {
            setFilteredProjects(projects.filter(p => p.category === selectedCategory));
        }
    }, [selectedCategory, projects]);

    return (
        <section id="projects" className="section-padding bg-dark-50 dark:bg-dark-900">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
                        A showcase of my work in physics, machine learning, web development, and IoT
                    </p>
                </motion.div>

                {/* Category Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-center gap-3 mb-12 flex-wrap"
                >
                    <FiFilter className="text-quantum-500 w-5 h-5" />
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${selectedCategory === category
                                    ? 'bg-gradient-to-r from-quantum-500 to-purple-500 text-white shadow-lg'
                                    : 'bg-white dark:bg-dark-950 text-dark-700 dark:text-dark-300 hover:bg-dark-100 dark:hover:bg-dark-800 border border-dark-200 dark:border-dark-800'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="w-12 h-12 border-4 border-quantum-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : filteredProjects.length > 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <ProjectCard project={project} />
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-dark-600 dark:text-dark-400 text-lg">
                            No projects available yet. Check back soon!
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
