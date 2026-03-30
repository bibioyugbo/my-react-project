// src/components/AsyncBoundary.tsx
import {type ReactNode, Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary';

interface AsyncBoundaryProps {
    children: ReactNode;
    fallback?: ReactNode; // Shown while component is loading
    errorFallback?: (props: { error: Error; retry: () => void }) => ReactNode; // Shown if loading fails
    onError?: (error: Error) => void; // Optional error reporting
}

export default function AsyncBoundary({
                                          children,
                                          fallback,
                                          errorFallback,
                                          onError,
                                      }: AsyncBoundaryProps) {
    return (
        <ErrorBoundary
            fallback={
                errorFallback
                    ? errorFallback
                    : ({ error, retry }) => (
                        <div style={{ padding: 20, textAlign: 'center' }}>
                            <p>Something went wrong: {error.message}</p>
                            <button onClick={retry}>Retry</button>
                        </div>
                    )
            }
            onError={(error) => {
                if (onError) onError(error);
            }}
        >
            <Suspense fallback={fallback ?? <div style={{ padding: 20 }}>Loading...</div>}>
                {children}
            </Suspense>
        </ErrorBoundary>
    );
}