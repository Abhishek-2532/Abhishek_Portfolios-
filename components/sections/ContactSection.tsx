'use client';

import { motion } from 'framer-motion';
import ContactForm from '@/components/ui/ContactForm';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi';

export default function ContactSection() {
    const contactInfo = [
        {
            icon: FiMail,
            label: 'Email',
            value: 'your.email@example.com',
            href: 'mailto:your.email@example.com',
        },
        {
            icon: FiMapPin,
            label: 'Location',
            value: 'City, Country',
            href: null,
        },
    ];

    const socialLinks = [
        {
            icon: FaGithub,
            label: 'GitHub',
            href: 'https://github.com/yourusername',
        },
        {
            icon: FaLinkedin,
            label: 'LinkedIn',
            href: 'https://linkedin.com/in/yourusername',
        },
        {
            icon: FaTwitter,
            label: 'Twitter',
            href: 'https://twitter.com/yourusername',
        },
        {
            icon: FaEnvelope,
            label: 'Email',
            href: 'mailto:your.email@example.com',
        },
    ];

    return (
        <section id="contact" className="section-padding bg-dark-50 dark:bg-dark-900">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Get in <span className="gradient-text">Touch</span>
                    </h2>
                    <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
                        Have a question or want to work together? Feel free to reach out!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div>
                            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

                            <div className="space-y-4">
                                {contactInfo.map((info, index) => (
                                    <div key={index} className="flex items-start gap-4">
                                        <div className="p-3 bg-quantum-100 dark:bg-quantum-900/20 rounded-lg">
                                            <info.icon className="w-6 h-6 text-quantum-500" />
                                        </div>
                                        <div>
                                            <p className="font-semibold mb-1">{info.label}</p>
                                            {info.href ? (
                                                <a
                                                    href={info.href}
                                                    className="text-dark-600 dark:text-dark-400 hover:text-quantum-500 dark:hover:text-quantum-400 transition-colors"
                                                >
                                                    {info.value}
                                                </a>
                                            ) : (
                                                <p className="text-dark-600 dark:text-dark-400">{info.value}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Social Links */}
                        <div>
                            <h3 className="text-2xl font-bold mb-6">Connect with Me</h3>
                            <div className="flex gap-4">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-4 bg-white dark:bg-dark-950 border border-dark-200 dark:border-dark-800 rounded-lg hover:bg-quantum-500 dark:hover:bg-quantum-500 hover:border-quantum-500 transition-all group"
                                        aria-label={social.label}
                                    >
                                        <social.icon className="w-6 h-6 text-dark-700 dark:text-dark-300 group-hover:text-white transition-colors" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Call to Action */}
                        <div className="bg-gradient-to-br from-quantum-500 to-purple-500 p-8 rounded-2xl text-white">
                            <h3 className="text-2xl font-bold mb-3">Let's Collaborate!</h3>
                            <p className="opacity-90 mb-4">
                                Whether you have a project idea, research opportunity, or just want to connect,
                                I'm always open to new possibilities.
                            </p>
                            <p className="font-semibold">Looking forward to hearing from you!</p>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="bg-white dark:bg-dark-950 p-8 rounded-2xl shadow-lg border border-dark-200 dark:border-dark-800">
                            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                            <ContactForm />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
