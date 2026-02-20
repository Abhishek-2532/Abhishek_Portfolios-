'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BlogCard from '@/components/ui/BlogCard';
import { getBlogPosts } from '@/lib/firebase/firestore';
import { BlogPost } from '@/types';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

export default function BlogSection() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            const data = await getBlogPosts(3); // Get latest 3 posts
            setPosts(data);
            setLoading(false);
        };

        fetchPosts();
    }, []);

    return (
        <section id="blog" className="section-padding bg-white dark:bg-dark-950">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Latest <span className="gradient-text">Blog Posts</span>
                    </h2>
                    <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
                        Thoughts, tutorials, and insights on physics, technology, and research
                    </p>
                </motion.div>

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="w-12 h-12 border-4 border-quantum-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : posts.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                            {posts.map((post, index) => (
                                <motion.div
                                    key={post.id}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <BlogCard post={post} />
                                </motion.div>
                            ))}
                        </div>

                        {/* View All Button */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <Link
                                href="/blog"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-quantum-500 to-purple-500 hover:from-quantum-600 hover:to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                            >
                                View All Posts
                                <FiArrowRight className="w-5 h-5" />
                            </Link>
                        </motion.div>
                    </>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-dark-600 dark:text-dark-400 text-lg">
                            No blog posts available yet. Check back soon!
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
