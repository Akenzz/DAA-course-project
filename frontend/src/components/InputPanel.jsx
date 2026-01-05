import React from 'react';
import { MapPin, Plus, Trash2, Search, RotateCcw, Upload } from 'lucide-react';
import './InputPanel.css';

function InputPanel({
    userLocation,
    setUserLocation,
    cabs,
    onAddCab,
    onRemoveCab,
    onCabChange,
    onFindNearestCab,
    onReset,
    onLoadSample,
    loading
}) {
    return (
        <div className="card input-panel">
            <div className="panel-header">
                <h2>Input Configuration</h2>
                <button onClick={onLoadSample} className="load-sample-btn">
                    <Upload className="icon-sm" />
                    <span>Load Sample</span>
                </button>
            </div>

            <div className="panel-actions-top">
                <button onClick={onFindNearestCab} disabled={loading} className="btn-primary btn-lg">
                    <Search className="icon-md" />
                    <span>{loading ? 'Processing...' : 'Find Nearest Cab'}</span>
                </button>
                <button onClick={onReset} className="btn-secondary">
                    <RotateCcw className="icon-md" />
                    <span>Reset</span>
                </button>
            </div>

            <div className="panel-content">
                <div className="location-section">
                    <div className="section-title">
                        <MapPin className="icon-md" />
                        <label>Your Location</label>
                    </div>
                    <div className="coords-grid">
                        <div>
                            <input
                                type="text"
                                placeholder="Latitude"
                                value={userLocation.latitude}
                                onChange={(e) => setUserLocation({ ...userLocation, latitude: e.target.value })}
                                className="input-field"
                            />
                            <p className="input-hint">Range: -90 to 90</p>
                        </div>
                        <div>
                            <input
                                type="text"
                                placeholder="Longitude"
                                value={userLocation.longitude}
                                onChange={(e) => setUserLocation({ ...userLocation, longitude: e.target.value })}
                                className="input-field"
                            />
                            <p className="input-hint">Range: -180 to 180</p>
                        </div>
                    </div>
                </div>

                <div className="cabs-section">
                    <div className="section-header">
                        <label>Available Cabs</label>
                        <button onClick={onAddCab} className="add-cab-btn">
                            <Plus className="icon-sm" />
                            <span>Add Cab</span>
                        </button>
                    </div>

                    <div className="cabs-list">
                        {cabs.map((cab) => (
                            <div key={cab.id} className="cab-item">
                                <div className="cab-header">
                                    <span className="cab-label">Cab {cab.id}</span>
                                    {cabs.length > 1 && (
                                        <button onClick={() => onRemoveCab(cab.id)} className="remove-btn">
                                            <Trash2 className="icon-sm" />
                                        </button>
                                    )}
                                </div>
                                <div className="cab-coords">
                                    <input
                                        type="text"
                                        placeholder="Latitude"
                                        value={cab.latitude}
                                        onChange={(e) => onCabChange(cab.id, 'latitude', e.target.value)}
                                        className="input-field"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Longitude"
                                        value={cab.longitude}
                                        onChange={(e) => onCabChange(cab.id, 'longitude', e.target.value)}
                                        className="input-field"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default InputPanel;