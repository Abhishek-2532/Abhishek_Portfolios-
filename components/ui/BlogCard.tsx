'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { BlogPost } from '@/types';
import { FiClock, FiCalendar } from 'react-icons/fi';

interface BlogCardProps {
    post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat('en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(date);
    };

    return (
        <Link href={`/blog/${post.slug}`}>
            <motion.article
                whileHover={{ y: -8 }}
                className="group bg-white dark:bg-dark-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-dark-200 dark:border-dark-800 cursor-pointer h-full flex flex-col"
            >
                {/* Featured Image */}
                {post.featuredImage && (
                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-quantum-500 to-purple-600">
                        <Image
                            src={post.featuredImage}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                    </div>
                )}

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                    {/* Category & Reading Time */}
                    <div className="flex items-center gap-4 mb-3 text-xs text-dark-600 dark:text-dark-400">
                        <span className="px-3 py-1 bg-quantum-100 dark:bg-quantum-900/20 text-quantum-700 dark:text-quantum-400 rounded-full font-medium">
                            {post.category}
                        </span>
                        <span className="flex items-center gap-1">
                            <FiClock className="w-3 h-3" />
                            {post.readingTime} min read
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-2 group-hover:text-quantum-500 transition-colors line-clamp-2">
                        {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-dark-600 dark:text-dark-400 text-sm mb-4 line-clamp-3 flex-1">
                        {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag, index) => (
                            <span
                                key={index}
                                className="text-xs text-dark-600 dark:text-dark-400"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-dark-200 dark:border-dark-800">
                        <span className="text-sm text-dark-600 dark:text-dark-400">{post.author}</span>
                        <span className="flex items-center gap-1 text-xs text-dark-500 dark:text-dark-500">
                            <FiCalendar className="w-3 h-3" />
                            {formatDate(post.publishDate)}
                        </span>
                    </div>
                </div>
            </motion.article>
        </Link>
    );
}
