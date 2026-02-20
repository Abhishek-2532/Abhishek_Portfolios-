'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Project } from '@/types';

interface ProjectCardProps {
    project: Project;
    onClick?: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            onClick={onClick}
            className="group cursor-pointer bg-white dark:bg-dark-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-dark-200 dark:border-dark-800"
        >
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-gradient-to-br from-quantum-500 to-purple-600">
                {project.imageUrl ? (
                    <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <span className="text-white text-lg font-semibold">{project.title}</span>
                    </div>
                )}

                {/* Featured Badge */}
                {project.featured && (
                    <div className="absolute top-4 right-4 bg-quantum-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        Featured
                    </div>
                )}

                {/* Category Tag */}
                <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
                    {project.category}
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-quantum-500 transition-colors">
                    {project.title}
                </h3>

                <p className="text-dark-600 dark:text-dark-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                        <span
                            key={index}
                            className="px-2 py-1 bg-quantum-100 dark:bg-quantum-900/20 text-quantum-700 dark:text-quantum-400 rounded text-xs font-medium"
                        >
                            {tech}
                        </span>
                    ))}
                    {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 rounded text-xs">
                            +{project.technologies.length - 3}
                        </span>
                    )}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-2 text-dark-600 dark:text-dark-400 hover:text-quantum-500 dark:hover:text-quantum-400 transition-colors text-sm"
                        >
                            <FaGithub className="w-4 h-4" />
                            <span>Code</span>
                        </a>
                    )}
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-2 text-dark-600 dark:text-dark-400 hover:text-quantum-500 dark:hover:text-quantum-400 transition-colors text-sm"
                        >
                            <FaExternalLinkAlt className="w-4 h-4" />
                            <span>Live Demo</span>
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
