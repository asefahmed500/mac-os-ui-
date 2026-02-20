import React from 'react';
import { WindowFrame } from '../components/os/WindowFrame';
import { useVFSStore } from '@/store/vfsStore';
import { useWindowStore } from '@/store/windowStore';

export function TextEdit() {
    const { windows } = useWindowStore();
    const { nodes, updateText } = useVFSStore();
    const { contextId } = windows['TextEdit'];

    const node = contextId ? nodes[contextId] : null;

    return (
        <WindowFrame id="TextEdit" title={node?.n || 'Untitled.txt'} defaultWidth={600} defaultHeight={450} defaultX={180} defaultY={80}>
            <textarea
                id="tx-area"
                value={node?.c || ''}
                onChange={(e) => {
                    if (contextId) updateText(contextId, e.target.value);
                }}
                disabled={!node}
                placeholder={!node ? "Right-click the desktop to create a new text file..." : ""}
                style={{ width: '100%', height: '100%', display: 'block' }}
            />
        </WindowFrame>
    );
}
