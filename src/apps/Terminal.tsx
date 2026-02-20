import React, { useState } from 'react';
import { WindowFrame } from '../components/os/WindowFrame';
import { useVFSStore } from '@/store/vfsStore';

export function Terminal() {
    const { nodes, deleteNode, createNode } = useVFSStore();
    const [history, setHistory] = useState<React.ReactNode[]>([<div key="start">Last login: Today on ttys000</div>]);
    const [inputVal, setInputVal] = useState('');
    const [tmDir, setTmDir] = useState('desk');

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            const val = inputVal.trim();
            const args = val.split(' ').filter(Boolean);
            const cmd = args[0];

            let out: React.ReactNode = '';

            switch (cmd) {
                case 'ls':
                    out = Object.values(nodes).filter(x => x.p === tmDir).map(x => x.n).join('    ');
                    break;
                case 'pwd':
                    out = '/Users/guest/' + (nodes[tmDir] ? nodes[tmDir].n : tmDir);
                    break;
                case 'cd':
                    if (!args[1] || args[1] === '.' || args[1] === '~') { setTmDir('desk'); }
                    else if (args[1] === '..') { setTmDir((nodes[tmDir] && nodes[tmDir].p !== 'root') ? nodes[tmDir].p : 'desk'); }
                    else {
                        let fnd = Object.values(nodes).find(x => x.p === tmDir && x.n === args[1] && x.t === 'd');
                        if (fnd) setTmDir(fnd.id); else out = `cd: ${args[1]}: No such directory`;
                    }
                    break;
                case 'mkdir':
                    if (!args[1]) { out = 'mkdir: missing operand'; break; }
                    createNode('d', tmDir, args[1]);
                    break;
                case 'touch':
                    if (!args[1]) { out = 'touch: missing file operand'; break; }
                    createNode('f', tmDir, args[1]);
                    break;
                case 'rm':
                    if (!args[1]) { out = 'rm: missing operand'; break; }
                    let toRm = Object.values(nodes).find(x => x.p === tmDir && x.n === args[1]);
                    if (toRm) { deleteNode(toRm.id); } else { out = `rm: ${args[1]}: No such file or directory`; }
                    break;
                case 'cat':
                    if (!args[1]) { out = 'cat: missing file operand'; break; }
                    let fc = Object.values(nodes).find(x => x.p === tmDir && x.n === args[1] && x.t === 'f');
                    out = fc ? (fc.c || '') : `cat: ${args[1]}: No such file`;
                    break;
                case 'clear':
                    setHistory([]);
                    setInputVal('');
                    return;
                case 'echo':
                    out = args.slice(1).join(' ').replace(/['"]/g, '');
                    break;
                case 'help':
                    out = 'Available commands: ls, pwd, cd, mkdir, touch, rm, cat, echo, clear, help';
                    break;
                case undefined: break;
                default: out = `-bash: ${cmd}: command not found`;
            }

            const pathName = nodes[tmDir] ? nodes[tmDir].n : tmDir;
            const prefix = `macbook:${pathName} guest$ `;

            const newEntry = (
                <div key={Date.now()}>
                    {val && <div>{prefix}{val}</div>}
                    {out && <div className="whitespace-pre-wrap">{out}</div>}
                </div>
            );

            if (val || out) setHistory(h => [...h, newEntry]);
            setInputVal('');
        }
    };

    return (
        <WindowFrame
            id="Terminal"
            title="bash - 80x24"
            defaultWidth={550}
            defaultHeight={380}
            defaultX={220}
            defaultY={110}
            headerStyle={{ background: '#222', borderBottom: '1px solid #333', color: '#aaa' }}
            bodyStyle={{ background: '#000' }}
        >
            <div id="term-out">
                {history}
                <div>
                    <span>macbook:{(nodes[tmDir] ? nodes[tmDir].n : tmDir)} guest$ </span>
                    <input
                        type="text"
                        id="term-inp"
                        value={inputVal}
                        onChange={e => setInputVal(e.target.value)}
                        onKeyDown={handleKeyDown}
                        autoComplete="off"
                        spellCheck="false"
                    />
                </div>
            </div>
        </WindowFrame>
    );
}
