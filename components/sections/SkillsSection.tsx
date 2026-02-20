'use client';

import { motion } from 'framer-motion';
import SkillBadge from '@/components/ui/SkillBadge';
import { skills } from '@/data';

export default function SkillsSection() {
    const categories = {
        'Programming': skills.filter(s => s.category === 'Programming'),
        'Technologies': skills.filter(s => s.category === 'Technologies'),
        'Tools': skills.filter(s => s.category === 'Tools'),
        'Hardware/IoT': skills.filter(s => s.category === 'Hardware/IoT'),
    };

    return (
        <section id="skills" className="section-padding bg-white dark:bg-dark-950">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        My <span className="gradient-text">Skills</span>
                    </h2>
                    <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
                        A diverse skill set spanning physics, programming, and modern technologies
                    </p>
                </motion.div>

                <div className="space-y-12">
                    {Object.entries(categories).map(([category, categorySkills], categoryIndex) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: categoryIndex * 0.1 }}
                        >
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="w-1 h-8 bg-gradient-to-b from-quantum-500 to-purple-500 rounded-full" />
                                {category}
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {categorySkills.map((skill, index) => (
                                    <SkillBadge key={index} skill={skill} />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
