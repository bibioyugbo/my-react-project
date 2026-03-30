// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from "./Navbar.tsx";
import { appRoutes } from "./routes/AppRoutes.tsx";
import AsyncBoundary from './components/AsyncBoundary';

function PageLoader() {
    return <div style={{ padding: 20 }}>Loading page...</div>;
}

export default function AsyncBoundaryApp() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                {appRoutes.map(({ path, element: PageComponent }) => (
                    <Route
                        key={path}
                        path={path}
                        element={
                            <AsyncBoundary
                                fallback={<PageLoader />}
                                errorFallback={({ error, retry }) => (
                                    <div style={{ padding: 20 }}>
                                        <p>Failed to load page: {error.message}</p>
                                        <button onClick={retry}>Retry</button>
                                    </div>
                                )}
                            >
                                {PageComponent}
                            </AsyncBoundary>
                        }
                    />
                ))}
            </Routes>
        </BrowserRouter>
    );
}