import React from 'react';
import { motion } from 'framer-motion';

/**
 * CustomSwitch Component
 * A highly accessible and animated toggle switch using Framer Motion.
 * Based on GOINFRA Design System specifications.
 */
const CustomSwitch = ({ isChecked, onToggle }) => {
    return (
        <motion.button
            type="button"
            role="switch"
            aria-checked={isChecked}
            onClick={onToggle}
            className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            animate={{ backgroundColor: isChecked ? 'var(--brand-primary)' : 'var(--neutral-300)' }}
        >
            <motion.span
                className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-md left-0"
                initial={false}
                animate={{ x: isChecked ? 22 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
        </motion.button>
    );
};

export default CustomSwitch;
