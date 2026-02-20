'use client';

import { motion } from 'framer-motion';
import { Skill } from '@/types';

interface SkillBadgeProps {
    skill: Skill;
}

export default function SkillBadge({ skill }: SkillBadgeProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-dark-900 p-4 rounded-xl shadow-md border border-dark-200 dark:border-dark-800 hover:shadow-lg transition-all"
        >
            <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-sm">{skill.name}</h3>
                <span className="text-xs text-quantum-500 font-medium">{skill.proficiency}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-dark-200 dark:bg-dark-800 rounded-full h-2 overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-quantum-500 to-purple-500 rounded-full"
                />
            </div>
        </motion.div>
    );
}
