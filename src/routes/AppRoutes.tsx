

import React, { lazy } from "react";

const Home = lazy(() => import("../Home"));
const Dashboard = React.lazy(() => import("../Dashboard"));

export const appRoutes = [
    { path: "/", element: <Home /> },
    { path: "/Dashboard", element: <Dashboard/>},
];