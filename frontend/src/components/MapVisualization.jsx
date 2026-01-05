import React, { useMemo } from 'react';
import { MapPin } from 'lucide-react';
import './MapVisualization.css';

function MapVisualization({ userLocation, cabs, result }) {
    const hasData = userLocation.latitude && userLocation.longitude &&
        cabs.some(cab => cab.latitude && cab.longitude);

    const bounds = useMemo(() => {
        if (!hasData) return null;

        const allLats = [parseFloat(userLocation.latitude)];
        const allLons = [parseFloat(userLocation.longitude)];

        cabs.forEach(cab => {
            if (cab.latitude && cab.longitude) {
                allLats.push(parseFloat(cab.latitude));
                allLons.push(parseFloat(cab.longitude));
            }
        });

        const minLat = Math.min(...allLats);
        const maxLat = Math.max(...allLats);
        const minLon = Math.min(...allLons);
        const maxLon = Math.max(...allLons);

        const padding = Math.max(maxLat - minLat, maxLon - minLon) * 0.2 || 0.1;

        return {
            minLat: minLat - padding,
            maxLat: maxLat + padding,
            minLon: minLon - padding,
            maxLon: maxLon + padding
        };
    }, [userLocation, cabs, hasData]);

    const mapToSVG = (lat, lon) => {
        if (!bounds) return { x: 0, y: 0 };

        const width = 600;
        const height = 400;
        const x = ((lon - bounds.minLon) / (bounds.maxLon - bounds.minLon)) * width;
        const y = height - ((lat - bounds.minLat) / (bounds.maxLat - bounds.minLat)) * height;

        return { x, y };
    };

    if (!hasData) {
        return (
            <div className="card map-viz">
                <h2>Map Visualization</h2>
                <div className="map-placeholder">
                    <MapPin className="placeholder-icon" />
                    <p>Enter coordinates to see the map</p>
                    <span className="placeholder-hint">Your location and cabs will appear here</span>
                </div>
            </div>
        );
    }

    const userPos = mapToSVG(parseFloat(userLocation.latitude), parseFloat(userLocation.longitude));

    const cabPositions = cabs
        .filter(cab => cab.latitude && cab.longitude)
        .map(cab => ({
            ...cab,
            pos: mapToSVG(parseFloat(cab.latitude), parseFloat(cab.longitude)),
            isNearest: result && result.nearestCabOriginalId === cab.id
        }));

    return (
        <div className="card map-viz">
            <h2>Visualization</h2>

            <div className="map-container">
                <svg viewBox="0 0 600 400" className="map-svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#27272a" strokeWidth="0.5" />
                        </pattern>
                    </defs>

                    <rect width="600" height="400" fill="#09090b" rx="8" />
                    <rect width="600" height="400" fill="url(#grid)" />

                    {result && result.nearestCab && cabPositions
                        .filter(cab => cab.isNearest)
                        .map(cab => (
                            <line
                                key={`path-${cab.id}`}
                                x1={userPos.x}
                                y1={userPos.y}
                                x2={cab.pos.x}
                                y2={cab.pos.y}
                                stroke="#22c55e"
                                strokeWidth="2"
                                strokeDasharray="5,5"
                                className="path-line"
                            />
                        ))}

                    {cabPositions.map(cab => (
                        <g key={`cab-${cab.id}`}>
                            {cab.isNearest && (
                                <circle
                                    cx={cab.pos.x}
                                    cy={cab.pos.y}
                                    r="20"
                                    fill="none"
                                    stroke="#22c55e"
                                    strokeWidth="2"
                                    opacity="0.4"
                                    className="pulse-ring"
                                />
                            )}

                            <circle
                                cx={cab.pos.x}
                                cy={cab.pos.y}
                                r="12"
                                fill={cab.isNearest ? "#22c55e" : "#8b5cf6"}
                                stroke={cab.isNearest ? "#34d399" : "#a78bfa"}
                                strokeWidth="2"
                            />

                            <text
                                x={cab.pos.x}
                                y={cab.pos.y - 20}
                                textAnchor="middle"
                                fill={cab.isNearest ? "#22c55e" : "#a78bfa"}
                                fontSize="12"
                                fontWeight="600"
                            >
                                Cab {cab.id}
                            </text>

                            {result && result.allCabs && (
                                <text
                                    x={cab.pos.x}
                                    y={cab.pos.y + 28}
                                    textAnchor="middle"
                                    fill="#71717a"
                                    fontSize="10"
                                >
                                    {result.allCabs.find(c => c.originalId === cab.id)?.distance.toFixed(2)} km
                                </text>
                            )}
                        </g>
                    ))}

                    <g>
                        <circle
                            cx={userPos.x}
                            cy={userPos.y}
                            r="14"
                            fill="#3b82f6"
                            stroke="#60a5fa"
                            strokeWidth="2"
                        />
                        <circle
                            cx={userPos.x}
                            cy={userPos.y}
                            r="6"
                            fill="#60a5fa"
                        />
                        <text
                            x={userPos.x}
                            y={userPos.y - 24}
                            textAnchor="middle"
                            fill="#60a5fa"
                            fontSize="12"
                            fontWeight="600"
                        >
                            You
                        </text>
                    </g>
                </svg>
            </div>

            <div className="map-legend">
                <div className="legend-item">
                    <div className="legend-dot user-dot"></div>
                    <span>Your Location</span>
                </div>
                <div className="legend-item">
                    <div className="legend-dot cab-dot"></div>
                    <span>Available Cabs</span>
                </div>
                {result && (
                    <div className="legend-item">
                        <div className="legend-dot nearest-dot"></div>
                        <span>Nearest Cab</span>
                    </div>
                )}
            </div>
        </div>
    );
}

export default MapVisualization;