'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FiAward, FiTarget, FiHeart } from 'react-icons/fi';

export default function AboutSection() {
    const education = [
        {
            degree: 'Integrated M.Sc. Physics',
            institution: 'Your University',
            duration: '2020 - 2025',
            location: 'City, Country',
            description: 'Specializing in Quantum Technology with a focus on quantum computing and quantum information theory.',
        },
    ];

    const interests = [
        'Quantum Computing',
        'Machine Learning & AI',
        'Web Development',
        'Data Science',
        'IoT & Embedded Systems',
        'Computational Physics',
    ];

    const goals = [
        'Contribute to quantum computing research',
        'Develop AI-powered solutions for real-world problems',
        'Bridge the gap between physics and technology',
        'Pursue PhD in Quantum Information Science',
    ];

    return (
        <section id="about" className="section-padding bg-dark-50 dark:bg-dark-900">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
                        Passionate about exploring the fundamental laws of nature and translating them into innovative technological solutions
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Profile Image & Journey */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="bg-white dark:bg-dark-950 p-8 rounded-2xl shadow-lg border border-dark-200 dark:border-dark-800">
                            <div className="flex items-start gap-6 mb-6">
                                <div className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0 border-4 border-quantum-500">
                                    <Image
                                        src="/images/profile.jpg"
                                        alt="Profile"
                                        fill
                                        className="object-cover"
                                        onError={(e) => {
                                            e.currentTarget.style.display = 'none';
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-br from-quantum-500 to-purple-600 flex items-center justify-center">
                                        <span className="text-white text-2xl font-bold">YN</span>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">Your Name</h3>
                                    <p className="text-quantum-500 font-semibold">Physics Student & Developer</p>
                                </div>
                            </div>

                            <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                <FiHeart className="text-quantum-500" />
                                My Journey
                            </h4>
                            <p className="text-dark-700 dark:text-dark-300 leading-relaxed mb-4">
                                My fascination with physics began in high school when I first learned about quantum mechanics.
                                The intersection of abstract mathematical concepts and real-world phenomena captivated me,
                                leading me to pursue an integrated masters in physics.
                            </p>
                            <p className="text-dark-700 dark:text-dark-300 leading-relaxed">
                                Throughout my academic journey, I've developed a keen interest in quantum computing and machine learning,
                                combining my love for theoretical physics with practical programming skills. I believe in leveraging
                                technology to solve complex problems and make scientific concepts accessible to everyone.
                            </p>
                        </div>
                    </motion.div>

                    {/* Education & Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        {/* Education */}
                        <div className="bg-white dark:bg-dark-950 p-8 rounded-2xl shadow-lg border border-dark-200 dark:border-dark-800">
                            <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <FiAward className="text-quantum-500" />
                                Education
                            </h4>
                            {education.map((edu, index) => (
                                <div key={index} className="border-l-4 border-quantum-500 pl-6 pb-4 last:pb-0">
                                    <h5 className="text-xl font-bold mb-1">{edu.degree}</h5>
                                    <p className="text-quantum-500 font-semibold mb-1">{edu.institution}</p>
                                    <p className="text-sm text-dark-600 dark:text-dark-400 mb-2">
                                        {edu.duration} • {edu.location}
                                    </p>
                                    <p className="text-dark-700 dark:text-dark-300">{edu.description}</p>
                                </div>
                            ))}
                        </div>

                        {/* Research Interests */}
                        <div className="bg-white dark:bg-dark-950 p-8 rounded-2xl shadow-lg border border-dark-200 dark:border-dark-800">
                            <h4 className="text-lg font-semibold mb-4">Research Interests</h4>
                            <div className="flex flex-wrap gap-3">
                                {interests.map((interest, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-quantum-100 dark:bg-quantum-900/20 text-quantum-700 dark:text-quantum-400 rounded-full text-sm font-medium"
                                    >
                                        {interest}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Career Goals */}
                        <div className="bg-white dark:bg-dark-950 p-8 rounded-2xl shadow-lg border border-dark-200 dark:border-dark-800">
                            <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <FiTarget className="text-quantum-500" />
                                Career Goals
                            </h4>
                            <ul className="space-y-3">
                                {goals.map((goal, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-quantum-500 rounded-full mt-2 flex-shrink-0" />
                                        <span className="text-dark-700 dark:text-dark-300">{goal}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
