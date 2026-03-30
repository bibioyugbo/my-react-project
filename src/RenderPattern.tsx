import React from "react";

interface Position {
    x: number;
    y: number;
}

interface MouseTrackerProps {
    render: (position: Position) => React.ReactNode;
}

export default function MouseTracker({ render }: MouseTrackerProps) {
    const [position, setPosition] = React.useState<Position>({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        setPosition({ x: e.clientX, y: e.clientY });
    };

    return (
        <div style={{ height: "100vh" }} onMouseMove={handleMouseMove}>
            {render(position)}
        </div>
    );
}