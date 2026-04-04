"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className='pt-15.25 min-h-screen flex items-center justify-center'>
      <div className='flex flex-col items-center gap-5 text-center p-10'>
        <motion.h1
          className='font-medium text-(length:--big-text-size) leading-none tracking-(--letter-spacing-tight) uppercase text-(--border)'
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          404
        </motion.h1>
        <motion.p
          className='text-(length:--body-uppercase-size) tracking-(--letter-spacing-body) uppercase text-(--text-secondary)'
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Page not found
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <Link
            href='/'
            className='text-[14px] tracking-(--letter-spacing-body) uppercase text-(--text-secondary) underline underline-offset-4 transition-colors duration-200 hover:text-(--text-primary)'
          >
            ← Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
