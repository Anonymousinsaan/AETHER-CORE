import { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { motion } from "framer-motion";

interface CardProps {
    children: ReactNode;
    className?: string;
    delay?: number;
}

export function Card({ children, className, delay = 0 }: CardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay }}
            className={cn(
                "bg-white/[0.03] border border-white/[0.08] rounded-3xl backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]",
                className
            )}
        >
            {children}
        </motion.div>
    );
}
