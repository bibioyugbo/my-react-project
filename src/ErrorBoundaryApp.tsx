// src/App.tsx
import { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from "./Navbar.tsx";
import { appRoutes } from "./routes/AppRoutes.tsx";
import ErrorBoundary from './components/ErrorBoundary';

// Loading fallback
function PageLoader() {
    return (
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"200px", gap:"1rem", color:"#888" }}>
            <div style={{ width:"36px", height:"36px", border:"3px solid #e5e7eb", borderTop:"3px solid #6366f1", borderRadius:"50%", animation:"spin 0.8s linear infinite" }} />
            <span>Loading page...</span>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}

export default function ErrorBoundaryApp() {
    return (
        <BrowserRouter>
            <Navbar />

            {/* Wrap lazy routes in ErrorBoundary + Suspense */}
            <ErrorBoundary>
                <Suspense fallback={<PageLoader />}>
                    <Routes>
                        {appRoutes.map(({ path, element: PageComponent }) => (
                            <Route key={path} path={path} element={PageComponent} />
                        ))}
                    </Routes>
                </Suspense>
            </ErrorBoundary>
        </BrowserRouter>
    );
}