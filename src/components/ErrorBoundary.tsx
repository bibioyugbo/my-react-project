// src/components/ErrorBoundary.tsx
import React, {type ReactNode } from 'react';

interface ErrorBoundaryProps {
    children: ReactNode;
    /**
     * Optional fallback component or function.
     * If provided, receives { error, retry }.
     */
    fallback?: (props: { error: Error; retry: () => void }) => ReactNode;
    onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
    reloadOnRetry?: boolean; // optional: reload page when retrying
}

interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error('Error caught in ErrorBoundary:', error, errorInfo);

        if (this.props.onError) {
            this.props.onError(error, errorInfo);
        }
    }

    handleRetry = () => {
        this.setState({ hasError: false, error: null });

        if (this.props.reloadOnRetry) {
            window.location.reload();
        }
    };

    render() {
        if (this.state.hasError) {
            if (this.props.fallback && this.state.error) {
                return this.props.fallback({ error: this.state.error, retry: this.handleRetry });
            }

            // Default fallback UI
            return (
                <div style={{ padding: 20, textAlign: 'center' }}>
                    <p>Something went wrong: {this.state.error?.message}</p>
                    <button onClick={this.handleRetry}>Retry</button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;