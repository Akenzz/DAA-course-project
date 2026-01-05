import React from 'react';
import { Navigation2 } from 'lucide-react';
import './Header.css';

function Header() {
    return (
        <header className="header">
            <div className="header-container">
                <div className="header-content">
                    <div className="header-left">
                        <div className="header-icon">
                            <Navigation2 className="nav-icon" />
                        </div>
                        <div className="header-text">
                            <h1>Nearest Cab Detection</h1>
                            <p>Dijkstra's Algorithm with Haversine Distance</p>
                        </div>
                    </div>

                    <div className="header-badges">
                        <div className="badge">
                            <span className="badge-label">Algorithm:</span>
                            <span className="badge-value">Dijkstra</span>
                        </div>
                        <div className="badge">
                            <span className="badge-label">Distance:</span>
                            <span className="badge-value">Haversine</span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
