import React, { useState } from 'react';
import { WindowFrame } from '../components/os/WindowFrame';

export function Settings() {
    const [activeTab, setActiveTab] = useState('wp');
    const [activeBg, setActiveBg] = useState('1614850715649-1d0106293bd1');

    const setBg = (id: string) => {
        setActiveBg(id);
        document.body.style.backgroundImage = `url('https://images.unsplash.com/photo-${id}?q=80&w=2070')`;
    };

    return (
        <WindowFrame id="Settings" title="System Settings" defaultWidth={700} defaultHeight={480} defaultX={200} defaultY={90}>
            <div className="sidebar" style={{ width: '200px' }}>
                <div onClick={() => setActiveTab('wp')} className={`sb-itm ${activeTab === 'wp' ? 'active' : ''}`}>
                    <i className="fa-solid fa-desktop" style={{ color: activeTab === 'wp' ? '#fff' : '#007aff' }}></i> Wallpaper
                </div>
                <div onClick={() => setActiveTab('wifi')} className={`sb-itm ${activeTab === 'wifi' ? 'active' : ''}`}>
                    <i className="fa-solid fa-wifi" style={{ color: activeTab === 'wifi' ? '#fff' : '#007aff' }}></i> Wi-Fi
                </div>
                <div onClick={() => setActiveTab('app')} className={`sb-itm ${activeTab === 'app' ? 'active' : ''}`}>
                    <i className="fa-solid fa-moon" style={{ color: activeTab === 'app' ? '#fff' : '#5856d6' }}></i> Appearance
                </div>
            </div>

            <div className="content">
                {activeTab === 'wp' && (
                    <>
                        <h2 className="c-hdr">Wallpaper</h2>
                        <div className="set-grid">
                            <div className={`bg-opt ${activeBg === '1614850715649-1d0106293bd1' ? 'act' : ''}`} onClick={() => setBg('1614850715649-1d0106293bd1')}>
                                <img src="https://images.unsplash.com/photo-1614850715649-1d0106293bd1?q=80&w=300" alt="Monterey" />
                                <span>Monterey</span>
                            </div>
                            <div className={`bg-opt ${activeBg === '1579546929518-9e396f3cc809' ? 'act' : ''}`} onClick={() => setBg('1579546929518-9e396f3cc809')}>
                                <img src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=300" alt="Abstract" />
                                <span>Abstract</span>
                            </div>
                            <div className={`bg-opt ${activeBg === '1622737133809-d95047b9e673' ? 'act' : ''}`} onClick={() => setBg('1622737133809-d95047b9e673')}>
                                <img src="https://images.unsplash.com/photo-1622737133809-d95047b9e673?q=80&w=300" alt="Light" />
                                <span>Light</span>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'wifi' && (
                    <>
                        <h2 className="c-hdr">Wi-Fi</h2>
                        <div style={{ background: 'rgba(128,128,128,0.1)', padding: '20px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <strong style={{ fontSize: '15px' }}>Wi-Fi</strong><br />
                                <span style={{ color: 'var(--txt-mut)', fontSize: '13px' }}>Connected to Network</span>
                            </div>
                            <div style={{ width: '44px', height: '24px', background: '#34c759', borderRadius: '12px', position: 'relative' }}>
                                <div style={{ width: '20px', height: '20px', background: '#fff', borderRadius: '50%', position: 'absolute', right: '2px', top: '2px', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}></div>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'app' && (
                    <>
                        <h2 className="c-hdr">Appearance</h2>
                        <button
                            onClick={() => document.documentElement.classList.toggle('dark-mode')}
                            style={{
                                padding: '10px 20px',
                                background: '#007aff',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontSize: '14px',
                                fontWeight: 600
                            }}
                        >
                            Toggle Light/Dark Mode
                        </button>
                    </>
                )}
            </div>
        </WindowFrame>
    );
}
