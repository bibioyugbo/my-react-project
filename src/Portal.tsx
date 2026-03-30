// Portal.tsx
import { createPortal } from 'react-dom';

// Module-level cache — lives outside React entirely
const containerCache = new Map<string, HTMLElement>();

function getOrCreateContainer(containerId: string): HTMLElement | null {
    if (typeof document === 'undefined') return null;

    if (!containerCache.has(containerId)) {
        let el = document.getElementById(containerId);
        if (!el) {
            el = document.createElement('div');
            el.id = containerId;
            document.body.appendChild(el);
        }
        containerCache.set(containerId, el);
    }

    return containerCache.get(containerId) ?? null;
}

export function Portal({
                           children,
                           containerId = 'portal-root',
                       }: {
    children: React.ReactNode;
    containerId?: string;
}) {
    const container = getOrCreateContainer(containerId);

    if (!container) return null;

    return createPortal(children, container);
}