import React from 'react';
import { motion } from 'framer-motion';
import { useWindowStore } from '@/store/windowStore';

interface WindowFrameProps {
    id: 'Finder' | 'TextEdit' | 'Terminal' | 'Calculator' | 'Safari' | 'Settings' | 'Notes';
    title: string;
    defaultWidth?: number;
    defaultHeight?: number;
    defaultX?: number;
    defaultY?: number;
    children: React.ReactNode;
    headerStyle?: React.CSSProperties;
    bodyStyle?: React.CSSProperties;
}

export function WindowFrame({
    id,
    title,
    children,
    defaultWidth = 600,
    defaultHeight = 400,
    defaultX = 100,
    defaultY = 100,
    headerStyle,
    bodyStyle
}: WindowFrameProps) {
    const { windows, closeApp, minimizeApp, maximizeApp, bringToFront } = useWindowStore();
    const win = windows[id];

    if (!win.isOpen || win.isMinimized) return null;

    return (
        <motion.div
            drag={!win.isMaximized}
            dragConstraints={{ top: 28, left: 0, right: window.innerWidth - 100, bottom: window.innerHeight - 100 }}
            dragMomentum={false}
            onMouseDown={() => bringToFront(id)}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{
                opacity: 1,
                scale: 1,
                width: win.isMaximized ? '100vw' : defaultWidth,
                height: win.isMaximized ? 'calc(100vh - 28px)' : defaultHeight,
                x: win.isMaximized ? 0 : defaultX,
                y: win.isMaximized ? 28 : defaultY,
                borderRadius: win.isMaximized ? '0px' : '12px'
            }}
            transition={{ duration: 0.2, ease: [0.165, 0.84, 0.44, 1] }}
            className="win"
            style={{
                zIndex: win.zIndex,
                width: win.isMaximized ? '100vw' : defaultWidth,
                height: win.isMaximized ? 'calc(100vh - 28px)' : defaultHeight,
                position: 'absolute'
            }}
        >
            <div
                className="win-hdr"
                style={headerStyle}
                onDoubleClick={() => maximizeApp(id)}
            >
                <div className="win-ctrls">
                    <div className="w-btn wb-r" onClick={(e) => { e.stopPropagation(); closeApp(id); }}>
                        <i className="fa-solid fa-xmark"></i>
                    </div>
                    <div className="w-btn wb-y" onClick={(e) => { e.stopPropagation(); minimizeApp(id); }}>
                        <i className="fa-solid fa-minus"></i>
                    </div>
                    <div className="w-btn wb-g" onClick={(e) => { e.stopPropagation(); maximizeApp(id); }}>
                        <i className="fa-solid fa-expand"></i>
                    </div>
                </div>
                <div className="win-tit">{title}</div>
            </div>
            <div className="win-bdy" style={bodyStyle}>
                {children}
            </div>
        </motion.div>
    );
}
