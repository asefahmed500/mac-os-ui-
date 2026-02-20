import React, { useState } from 'react';
import { WindowFrame } from '../components/os/WindowFrame';

export function Safari() {
    const [url, setUrl] = useState('https://en.wikipedia.org');
    const [inputVal, setInputVal] = useState(url);

    const handleGo = () => {
        let finalUrl = inputVal;
        if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
            finalUrl = 'https://' + finalUrl;
        }
        setUrl(finalUrl);
        setInputVal(finalUrl);
    };

    return (
        <WindowFrame id="Safari" title="" defaultWidth={900} defaultHeight={600} defaultX={80} defaultY={40}>
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--win-bg)' }}>
                <div className="sf-tb">
                    <div className="sf-nav">
                        <i className="fa-solid fa-chevron-left" style={{ cursor: 'not-allowed', opacity: 0.5 }}></i>
                        <i className="fa-solid fa-chevron-right" style={{ cursor: 'not-allowed', opacity: 0.5 }}></i>
                        <i className="fa-solid fa-rotate-right" onClick={() => setUrl(url + ' ')} style={{ cursor: 'pointer' }}></i>
                    </div>
                    <div className="sf-url-cnt" style={{ flex: 1 }}>
                        <i className="fa-solid fa-lock" style={{ fontSize: '10px', opacity: 0.5 }}></i>
                        <input
                            type="text"
                            className="sf-inp"
                            value={inputVal}
                            onChange={(e) => setInputVal(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleGo()}
                            style={{ flex: 1, marginLeft: '8px' }}
                        />
                    </div>
                </div>
                <div className="win-bdy">
                    <iframe src={url} className="sf-frm" title="Safari Browser" style={{ width: '100%', height: '100%', border: 'none', background: '#fff' }} />
                </div>
            </div>
        </WindowFrame>
    );
}
