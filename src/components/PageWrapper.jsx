import React from "react";
import { motion } from "framer-motion";

export default function PageWrapper({ children }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="
                    w-[375px] 
                    h-screen 
                    bg-white 
                    rounded-2xl 
                    overflow-y-auto 
                    shadow-2xl
                    hide-scrollbar
                "
                style={{
                    /* Fallback for browsers that don't support the CSS class yet */
                    msOverflowStyle: 'none',  /* IE and Edge */
                    scrollbarWidth: 'none'    /* Firefox */
                }}
            >
                {children}
            </motion.div>
        </div>
    );
}