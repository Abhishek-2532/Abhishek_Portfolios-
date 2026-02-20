'use client';

import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark-100 dark:bg-dark-950 border-t border-dark-200 dark:border-dark-800">
            <div className="container-custom py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* About */}
                    <div>
                        <h3 className="text-lg font-bold gradient-text mb-4">Portfolio</h3>
                        <p className="text-dark-600 dark:text-dark-400 text-sm">
                            A passionate physics student exploring the intersection of quantum technology,
                            machine learning, and web development.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#about" className="text-dark-600 dark:text-dark-400 hover:text-quantum-500 transition-colors">
                                    About
                                </a>
                            </li>
                            <li>
                                <a href="#projects" className="text-dark-600 dark:text-dark-400 hover:text-quantum-500 transition-colors">
                                    Projects
                                </a>
                            </li>
                            <li>
                                <a href="#blog" className="text-dark-600 dark:text-dark-400 hover:text-quantum-500 transition-colors">
                                    Blog
                                </a>
                            </li>
                            <li>
                                <a href="#contact" className="text-dark-600 dark:text-dark-400 hover:text-quantum-500 transition-colors">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Connect</h3>
                        <div className="flex space-x-4">
                            <a
                                href="https://github.com/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-dark-200 dark:bg-dark-900 rounded-lg hover:bg-quantum-500 dark:hover:bg-quantum-500 transition-colors group"
                                aria-label="GitHub"
                            >
                                <FaGithub className="w-5 h-5 text-dark-700 dark:text-dark-300 group-hover:text-white" />
                            </a>
                            <a
                                href="https://linkedin.com/in/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-dark-200 dark:bg-dark-900 rounded-lg hover:bg-quantum-500 dark:hover:bg-quantum-500 transition-colors group"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin className="w-5 h-5 text-dark-700 dark:text-dark-300 group-hover:text-white" />
                            </a>
                            <a
                                href="https://twitter.com/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-dark-200 dark:bg-dark-900 rounded-lg hover:bg-quantum-500 dark:hover:bg-quantum-500 transition-colors group"
                                aria-label="Twitter"
                            >
                                <FaTwitter className="w-5 h-5 text-dark-700 dark:text-dark-300 group-hover:text-white" />
                            </a>
                            <a
                                href="mailto:your.email@example.com"
                                className="p-3 bg-dark-200 dark:bg-dark-900 rounded-lg hover:bg-quantum-500 dark:hover:bg-quantum-500 transition-colors group"
                                aria-label="Email"
                            >
                                <FaEnvelope className="w-5 h-5 text-dark-700 dark:text-dark-300 group-hover:text-white" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-dark-200 dark:border-dark-800">
                    <p className="text-center text-sm text-dark-600 dark:text-dark-400">
                        © {currentYear} Your Name. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
