import React, { useState, useEffect } from 'react';
import { useWindowStore } from '@/store/windowStore';

export function MenuBar() {
    const { activeApp } = useWindowStore();
    const [timeStr, setTimeStr] = useState('');

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', weekday: 'short' }));
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    const toggleDark = () => document.documentElement.classList.toggle('dark-mode');

    return (
        <div className="menubar">
            <div className="mb-grp">
                <div className="mb-itm"><i className="fab fa-apple" style={{ fontSize: '16px' }}></i>
                    <div className="dropdown">
                        <div className="dd-itm" onClick={() => alert('macOS React Simulator\nRebuilt with Vite, Tailwind, Zustand & Shadcn')}>About This Mac</div>
                        <div className="dd-div"></div>
                        <div className="dd-itm" onClick={() => useWindowStore.getState().openApp('Settings')}>System Settings...</div>
                        <div className="dd-div"></div>
                        <div className="dd-itm" onClick={() => window.location.reload()}>Restart...</div>
                    </div>
                </div>
                <div className="mb-itm mb-bold">{activeApp}</div>
                <div className="mb-itm">File
                    <div className="dropdown">
                        <div className="dd-itm" onClick={() => alert('Use Desktop right-click to create folders')}>New Folder</div>
                        <div className="dd-itm" onClick={() => alert('Use Desktop right-click to create files')}>New Text File</div>
                        <div className="dd-div"></div>
                        <div className="dd-itm" onClick={() => activeApp && useWindowStore.getState().closeApp(activeApp as any)}>Close Window</div>
                    </div>
                </div>
                <div className="mb-itm">Edit</div>
                <div className="mb-itm">View</div>
                <div className="mb-itm">Go</div>
                <div className="mb-itm">Window</div>
                <div className="mb-itm">Help</div>
            </div>
            <div className="mb-grp">
                <div className="mb-itm" onClick={() => {
                    const el = document.getElementById('spotlight');
                    if (el) el.style.display = el.style.display === 'block' ? 'none' : 'block';
                }} title="Spotlight Search">
                    <i className="fa-solid fa-magnifying-glass"></i>
                </div>
                <div className="mb-itm" onClick={toggleDark} title="Toggle Dark Mode">🌓</div>
                <div className="mb-itm"><i className="fa-solid fa-wifi"></i></div>
                <div className="mb-itm"><i className="fa-solid fa-battery-full"></i></div>
                <div className="mb-itm">{timeStr}</div>
            </div>
        </div>
    );
}
