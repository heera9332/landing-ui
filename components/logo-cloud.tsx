'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const logos = [
  { name: 'TechCorp', width: 120 },
  { name: 'Innovate Inc', width: 140 },
  { name: 'FutureScale', width: 130 },
  { name: 'CloudNine', width: 110 },
  { name: 'DataFlow', width: 125 },
  { name: 'NextGen', width: 135 },
  { name: 'Quantum', width: 115 },
  { name: 'Synthesis', width: 145 },
];

interface LogoCloudProps {
  className?: string;
}

export default function LogoCloud({ className }: LogoCloudProps) {
  return (
    <section id="partners" className={cn("py-20 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800", className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Trusted by leading companies worldwide
          </p>
        </motion.div>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-16"
            animate={{
              x: [0, -1920],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear',
              },
            }}
          >
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 flex items-center justify-center"
                style={{ width: logo.width }}
              >
                <div className="text-2xl font-bold text-slate-400 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-400 transition-colors">
                  {logo.name}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
