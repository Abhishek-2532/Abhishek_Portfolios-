'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { FiDownload, FiArrowDown } from 'react-icons/fi';
import { useEffect, useState } from 'react';

export default function HeroSection() {
    const [text, setText] = useState('');
    const fullText = 'Physics Student & Developer';
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < fullText.length) {
            const timeout = setTimeout(() => {
                setText(prev => prev + fullText[index]);
                setIndex(index + 1);
            }, 100);
            return () => clearTimeout(timeout);
        }
    }, [index]);

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white dark:bg-dark-950">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute w-96 h-96 -top-48 -left-48 bg-quantum-500/30 rounded-full blur-3xl animate-pulse-slow" />
                <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-purple-500/30 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
            </div>

            <div className="container-custom relative z-10 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mb-4"
                        >
                            <span className="text-quantum-500 font-semibold text-lg">Welcome to my portfolio</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
                        >
                            Hi, I'm <span className="gradient-text">Your Name</span>
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-2xl md:text-3xl font-semibold mb-6 h-12 text-dark-700 dark:text-dark-300"
                        >
                            {text}
                            <span className="animate-pulse">|</span>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="text-lg text-dark-600 dark:text-dark-400 mb-8 max-w-xl"
                        >
                            Integrated M.Sc. Physics student specializing in Quantum Technology,
                            Machine Learning, and Web Development. Passionate about bridging theoretical
                            physics with practical technology solutions.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap gap-4 mb-8"
                        >
                            <a
                                href="#projects"
                                className="px-8 py-4 bg-gradient-to-r from-quantum-500 to-purple-500 hover:from-quantum-600 hover:to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                            >
                                View Projects
                            </a>
                            <a
                                href="#resume"
                                className="px-8 py-4 bg-white dark:bg-dark-900 border-2 border-quantum-500 text-quantum-500 hover:bg-quantum-50 dark:hover:bg-quantum-900/20 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                            >
                                <FiDownload className="w-5 h-5" />
                                Download Resume
                            </a>
                            <a
                                href="#contact"
                                className="px-8 py-4 bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                            >
                                Contact Me
                            </a>
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            className="flex gap-4"
                        >
                            <a
                                href="https://github.com/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-dark-100 dark:bg-dark-900 rounded-lg hover:bg-quantum-500 dark:hover:bg-quantum-500 transition-colors group"
                                aria-label="GitHub"
                            >
                                <FaGithub className="w-6 h-6 text-dark-700 dark:text-dark-300 group-hover:text-white" />
                            </a>
                            <a
                                href="https://linkedin.com/in/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-dark-100 dark:bg-dark-900 rounded-lg hover:bg-quantum-500 dark:hover:bg-quantum-500 transition-colors group"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin className="w-6 h-6 text-dark-700 dark:text-dark-300 group-hover:text-white" />
                            </a>
                            <a
                                href="https://twitter.com/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-dark-100 dark:bg-dark-900 rounded-lg hover:bg-quantum-500 dark:hover:bg-quantum-500 transition-colors group"
                                aria-label="Twitter"
                            >
                                <FaTwitter className="w-6 h-6 text-dark-700 dark:text-dark-300 group-hover:text-white" />
                            </a>
                            <a
                                href="mailto:your.email@example.com"
                                className="p-3 bg-dark-100 dark:bg-dark-900 rounded-lg hover:bg-quantum-500 dark:hover:bg-quantum-500 transition-colors group"
                                aria-label="Email"
                            >
                                <FaEnvelope className="w-6 h-6 text-dark-700 dark:text-dark-300 group-hover:text-white" />
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="flex justify-center lg:justify-end"
                    >
                        <div className="relative w-80 h-80 md:w-96 md:h-96">
                            {/* Gradient Border */}
                            <div className="absolute inset-0 bg-gradient-to-r from-quantum-500 via-purple-500 to-pink-500 rounded-full animate-gradient blur-xl opacity-75" />

                            {/* Image Container */}
                            <div className="relative w-full h-full bg-dark-100 dark:bg-dark-900 rounded-full overflow-hidden border-4 border-white dark:border-dark-950 shadow-2xl">
                                <Image
                                    src="/images/profile.jpg"
                                    alt="Profile"
                                    fill
                                    className="object-cover"
                                    priority
                                    onError={(e) => {
                                        // Fallback to gradient background if image fails to load
                                        e.currentTarget.style.display = 'none';
                                    }}
                                />
                                {/* Fallback gradient if image doesn't exist */}
                                <div className="absolute inset-0 bg-gradient-to-br from-quantum-500 to-purple-600 flex items-center justify-center">
                                    <span className="text-white text-6xl font-bold">YN</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                >
                    <a href="#about" className="flex flex-col items-center text-dark-600 dark:text-dark-400 hover:text-quantum-500 dark:hover:text-quantum-400 transition-colors">
                        <span className="text-sm mb-2">Scroll Down</span>
                        <FiArrowDown className="w-6 h-6 animate-bounce" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
