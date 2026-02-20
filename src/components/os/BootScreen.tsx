import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCircle2 } from 'lucide-react';

export function BootScreen() {
    const [unlocked, setUnlocked] = useState(false);

    return (
        <AnimatePresence>
            {!unlocked && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.165, 0.84, 0.44, 1] }}
                    className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[url('https://images.unsplash.com/photo-1614850715649-1d0106293bd1?q=80&w=2070')] bg-cover bg-center before:absolute before:inset-0 before:bg-black/30 before:backdrop-blur-xl before:-z-10"
                >
                    <div className="flex flex-col items-center">
                        <UserCircle2 className="w-24 h-24 text-white drop-shadow-2xl mb-4" />
                        <h2 className="text-white text-2xl font-medium drop-shadow-md tracking-wide">Guest User</h2>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            className="mt-6 px-5 py-2.5 rounded-full border border-white/20 outline-none bg-white/20 text-white text-center text-sm w-56 transition-all duration-200 backdrop-blur-md focus:bg-white/30 focus:border-white/50 placeholder:text-white/70 shadow-inner"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') setUnlocked(true);
                            }}
                            autoFocus
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
