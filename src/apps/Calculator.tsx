import React, { useState } from 'react';
import { WindowFrame } from '../components/os/WindowFrame';

export function Calculator() {
    const [cExp, setCExp] = useState('');
    const [display, setDisplay] = useState('0');
    const [newNum, setNewNum] = useState(false);

    const handleBtn = (btn: string) => {
        if (btn === 'AC') { setCExp(''); setDisplay('0'); setNewNum(false); }
        else if (btn === '=') {
            try {
                let res = eval(cExp);
                res = Math.round(res * 100000) / 100000;
                setCExp(res.toString());
                setDisplay(res.toString());
                setNewNum(true);
            } catch (err) { setDisplay('Error'); setCExp(''); }
        }
        else if (['/', '*', '-', '+'].includes(btn)) {
            setCExp(prev => prev + btn);
            setNewNum(false);
        }
        else {
            let newExp = cExp;
            if (newNum) { newExp = ''; setNewNum(false); }
            newExp += btn;
            setCExp(newExp);

            const parts = newExp.split(/[+/*-]/);
            setDisplay(parts[parts.length - 1] || '0');
        }
    };

    const layout = ['AC', '+/-', '%', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='];

    return (
        <WindowFrame
            id="Calculator"
            title=""
            defaultWidth={232}
            defaultHeight={320}
            defaultX={300}
            defaultY={130}
            headerStyle={{ background: '#222', border: 'none', height: '30px' }}
            bodyStyle={{ display: 'flex', flexDirection: 'column', height: '100%' }}
        >
            <div style={{ fontSize: '45px', fontWeight: 300, textAlign: 'right', padding: '5px 15px 10px 15px', background: '#222', color: '#fff' }}>
                {display}
            </div>
            <div className="calc-grid" style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: 'repeat(5, 1fr)' }}>
                {layout.map((btn) => {
                    const isOp = ['/', '*', '-', '+', '='].includes(btn);
                    const isTop = ['AC', '+/-', '%'].includes(btn);
                    return (
                        <div
                            key={btn}
                            onClick={() => handleBtn(btn)}
                            className={`c-btn ${isOp ? 'c-op' : isTop ? 'c-top' : ''}`}
                            style={btn === '0' ? { gridColumn: 'span 2' } : {}}
                        >
                            {btn}
                        </div>
                    );
                })}
            </div>
        </WindowFrame>
    );
}
