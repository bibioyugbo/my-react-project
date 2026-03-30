// Modal.tsx
import { useEffect, useCallback, type ReactNode, type FC } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
}

export const Modal: FC<ModalProps> = ({ isOpen, onClose, title, children }) => {

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
    }, [onClose]);

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
        }
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, handleKeyDown]);

    if (!isOpen) return null;

    return createPortal(
        <>

                <div>
                    <div
                        className="modal-overlay"
                        onClick={onClose}
                        aria-hidden="true"
                        style={{
                            position: 'fixed', inset: 0,
                            background: 'rgba(0,0,0,0.5)',
                            zIndex: 1000,
                        }}
                    />

                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-title"
                        onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                        style={{
                            position: 'fixed',
                            top: '50%', left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background: '#fff',
                            borderRadius: '8px',
                            padding: '24px',
                            zIndex: 1001,
                            minWidth: '400px',
                        }}
                    >
                        <h2 id="modal-title">{title}</h2>
                        <div>{children}</div>
                        <button onClick={onClose} aria-label="Close modal">×</button>
                    </div>
                </div>

        </>,
        document.body
    );
};