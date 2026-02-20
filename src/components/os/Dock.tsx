import React from 'react';
import { useWindowStore } from '@/store/windowStore';
import { useVFSStore } from '@/store/vfsStore';

export function Dock() {
    const { openApp, windows } = useWindowStore();
    const { nodes } = useVFSStore();

    const apps = [
        { id: 'Finder', icon: 'fa-regular fa-face-smile', bgClass: 'ic-find' },
        { id: 'Launchpad', icon: 'fa-solid fa-rocket', bgClass: 'ic-lnch', isAction: true },
        { id: 'Safari', icon: 'fa-regular fa-compass', bgClass: 'ic-saf' },
        { id: 'Notes', icon: 'fa-solid fa-note-sticky', bgClass: 'ic-note' },
        { id: 'Terminal', icon: 'fa-solid fa-terminal', bgClass: 'ic-term' },
        { id: 'TextEdit', icon: 'fa-solid fa-pen-nib', bgClass: 'ic-txt' },
        { id: 'Calculator', icon: 'fa-solid fa-calculator', bgClass: 'ic-calc' },
        { id: 'Settings', icon: 'fa-solid fa-gear', bgClass: 'ic-set' },
    ];

    return (
        <div className="dock-wrap">
            <div className="dock" id="sys-dock">
                {apps.map((app) => {
                    const isRunning = windows[app.id]?.isOpen ? 'run' : '';
                    return (
                        <div
                            key={app.id}
                            className={`dk-itm ${isRunning}`}
                            onClick={() => {
                                if (app.id === 'Launchpad') {
                                    // toggleLaunchpad logic goes here
                                    const lp = document.getElementById('launchpad');
                                    if (lp) lp.classList.toggle('show');
                                } else {
                                    openApp(app.id as any);
                                }
                            }}
                        >
                            <div className="tooltip">{app.id}</div>
                            <div className={`dk-icn ${app.bgClass}`}>
                                <i className={app.icon}></i>
                            </div>
                        </div>
                    );
                })}
                <div className="dock-divider"></div>
                <div
                    className="dk-itm"
                    onClick={() => {
                        // navFinder('trash') logic is complex here, but we just open Finder for now.
                        openApp('Finder');
                    }}
                >
                    <div className="tooltip">Trash</div>
                    <div className="dk-icn" style={{ background: 'rgba(255,255,255,0.4)' }}>
                        <i className="fa-solid fa-trash-can" style={{ color: '#666' }}></i>
                    </div>
                </div>
            </div>
        </div>
    );
}
