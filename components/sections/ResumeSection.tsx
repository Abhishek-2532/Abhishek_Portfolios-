'use client';

import { motion } from 'framer-motion';
import { FiDownload, FiEye } from 'react-icons/fi';

export default function ResumeSection() {
    // In a real implementation, this URL would come from Firebase Storage
    const resumeUrl = '/resume.pdf';

    return (
        <section id="resume" className="section-padding bg-dark-50 dark:bg-dark-900">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        My <span className="gradient-text">Resume</span>
                    </h2>
                    <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
                        Download my resume to learn more about my qualifications and experiences
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="bg-white dark:bg-dark-950 p-8 md:p-12 rounded-2xl shadow-lg border border-dark-200 dark:border-dark-800">
                        {/* Resume Preview */}
                        <div className="mb-8 bg-dark-100 dark:bg-dark-900 rounded-lg overflow-hidden border border-dark-200 dark:border-dark-800">
                            <div className="aspect-[8.5/11] flex items-center justify-center">
                                <div className="text-center">
                                    <FiEye className="w-16 h-16 mx-auto mb-4 text-quantum-500" />
                                    <p className="text-dark-600 dark:text-dark-400">Resume Preview</p>
                                    <p className="text-sm text-dark-500 dark:text-dark-500 mt-2">
                                        PDF preview will appear here
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href={resumeUrl}
                                download
                                className="px-8 py-4 bg-gradient-to-r from-quantum-500 to-purple-500 hover:from-quantum-600 hover:to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                            >
                                <FiDownload className="w-5 h-5" />
                                Download Resume
                            </a>
                            <a
                                href={resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 bg-white dark:bg-dark-900 border-2 border-quantum-500 text-quantum-500 hover:bg-quantum-50 dark:hover:bg-quantum-900/20 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                            >
                                <FiEye className="w-5 h-5" />
                                View in New Tab
                            </a>
                        </div>

                        {/* Note */}
                        <div className="mt-8 text-center text-sm text-dark-600 dark:text-dark-400">
                            <p>Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
