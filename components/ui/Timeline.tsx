'use client';

import { motion } from 'framer-motion';
import { Experience } from '@/types';
import { FiDownload, FiCalendar, FiMapPin } from 'react-icons/fi';

interface TimelineProps {
    experiences: Experience[];
}

export default function Timeline({ experiences }: TimelineProps) {
    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(date);
    };

    return (
        <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-quantum-500 to-purple-500 transform md:-translate-x-1/2" />

            {/* Timeline Items */}
            <div className="space-y-12">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={exp.id}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className={`flex flex-col md:flex-row gap-8 items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                            }`}
                    >
                        {/* Content */}
                        <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                            <div className="bg-white dark:bg-dark-900 p-6 rounded-xl shadow-lg border border-dark-200 dark:border-dark-800 hover:shadow-xl transition-shadow">
                                {/* Header */}
                                <div className="mb-4">
                                    <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
                                    <p className="text-quantum-500 font-semibold mb-2">{exp.organization}</p>

                                    {exp.mentor && (
                                        <p className="text-sm text-dark-600 dark:text-dark-400 mb-1">
                                            Mentor: {exp.mentor}
                                        </p>
                                    )}

                                    {exp.speaker && (
                                        <p className="text-sm text-dark-600 dark:text-dark-400 mb-1">
                                            Speaker: {exp.speaker}
                                        </p>
                                    )}

                                    <div className="flex items-center gap-4 text-sm text-dark-600 dark:text-dark-400 mt-2">
                                        <span className="flex items-center gap-1">
                                            <FiCalendar className="w-4 h-4" />
                                            {formatDate(exp.duration.start)}
                                            {exp.duration.end && ` - ${formatDate(exp.duration.end)}`}
                                        </span>
                                        {exp.location && (
                                            <span className="flex items-center gap-1">
                                                <FiMapPin className="w-4 h-4" />
                                                {exp.location}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="text-dark-700 dark:text-dark-300 mb-4">
                                    {exp.description}
                                </p>

                                {/* Topics/Skills */}
                                {exp.topics && exp.topics.length > 0 && (
                                    <div className="mb-4">
                                        <h4 className="text-sm font-semibold mb-2">Topics Covered:</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {exp.topics.map((topic, i) => (
                                                <span
                                                    key={i}
                                                    className="px-3 py-1 bg-quantum-100 dark:bg-quantum-900/20 text-quantum-700 dark:text-quantum-400 rounded-full text-xs"
                                                >
                                                    {topic}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Tools */}
                                {exp.tools && exp.tools.length > 0 && (
                                    <div className="mb-4">
                                        <h4 className="text-sm font-semibold mb-2">Tools Used:</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {exp.tools.map((tool, i) => (
                                                <span
                                                    key={i}
                                                    className="px-3 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 rounded-full text-xs"
                                                >
                                                    {tool}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Achievements */}
                                {exp.achievements && exp.achievements.length > 0 && (
                                    <div className="mb-4">
                                        <h4 className="text-sm font-semibold mb-2">Achievements:</h4>
                                        <ul className="list-disc list-inside space-y-1 text-sm text-dark-600 dark:text-dark-400">
                                            {exp.achievements.map((achievement, i) => (
                                                <li key={i}>{achievement}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Certificate */}
                                {exp.certificateUrl && (
                                    <a
                                        href={exp.certificateUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-quantum-500 hover:text-quantum-600 transition-colors text-sm font-medium"
                                    >
                                        <FiDownload className="w-4 h-4" />
                                        View Certificate
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Timeline Dot */}
                        <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 mt-2">
                            <div className="w-4 h-4 bg-quantum-500 rounded-full border-4 border-white dark:border-dark-950 shadow-lg" />
                        </div>

                        {/* Spacer for desktop */}
                        <div className="hidden md:block flex-1" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
