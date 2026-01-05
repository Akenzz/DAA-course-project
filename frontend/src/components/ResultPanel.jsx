import React from 'react';
import './ResultPanel.css';

function ResultPanel({ result }) {
    if (!result) return null;

    const displayCabId = result.nearestCabOriginalId || result.nearestCab;

    return (
        <div className="result-panel">
            <div className="result-card result-cab">
                <div className="result-header">
                    <span className="result-label">Nearest Cab</span>
                </div>
                <div className="result-value">Cab {displayCabId}</div>
            </div>            <div className="result-card result-distance">
                <div className="result-header">
                    <span className="result-label">Distance</span>
                </div>
                <div className="result-value">
                    {result.distance.toFixed(2)} <span className="unit">km</span>
                </div>
            </div>

            <div className="result-card result-time">
                <div className="result-header">
                    <span className="result-label">Execution Time</span>
                </div>
                <div className="result-value">
                    {result.executionTime} <span className="unit">ms</span>
                </div>
            </div>
        </div>
    );
}

export default ResultPanel;
