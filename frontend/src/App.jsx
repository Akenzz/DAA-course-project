import React, { useState } from 'react';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import MapVisualization from './components/MapVisualization';
import ResultPanel from './components/ResultPanel';
import ConsoleOutput from './components/ConsoleOutput';
import { Navigation, Loader2 } from 'lucide-react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL;

function App() {
    const [userLocation, setUserLocation] = useState({ latitude: '', longitude: '' });
    const [cabs, setCabs] = useState([{ id: 1, latitude: '', longitude: '' }]);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleAddCab = () => {
        const newId = Math.max(...cabs.map(c => c.id), 0) + 1;
        setCabs([{ id: newId, latitude: '', longitude: '' }, ...cabs]);
    }; const handleRemoveCab = (id) => {
        if (cabs.length > 1) {
            setCabs(cabs.filter(cab => cab.id !== id));
        }
    };

    const handleCabChange = (id, field, value) => {
        setCabs(cabs.map(cab =>
            cab.id === id ? { ...cab, [field]: value } : cab
        ));
    };

    const validateInputs = () => {
        if (!userLocation.latitude || !userLocation.longitude) {
            setError('Please enter user location coordinates');
            return false;
        }

        const userLat = parseFloat(userLocation.latitude);
        const userLon = parseFloat(userLocation.longitude);

        if (isNaN(userLat) || isNaN(userLon)) {
            setError('Invalid user location coordinates');
            return false;
        }

        if (userLat < -90 || userLat > 90 || userLon < -180 || userLon > 180) {
            setError('User coordinates out of valid range');
            return false;
        }

        for (let cab of cabs) {
            if (!cab.latitude || !cab.longitude) {
                setError(`Please enter coordinates for Cab ${cab.id}`);
                return false;
            }

            const cabLat = parseFloat(cab.latitude);
            const cabLon = parseFloat(cab.longitude);

            if (isNaN(cabLat) || isNaN(cabLon)) {
                setError(`Invalid coordinates for Cab ${cab.id}`);
                return false;
            }

            if (cabLat < -90 || cabLat > 90 || cabLon < -180 || cabLon > 180) {
                setError(`Cab ${cab.id} coordinates out of valid range`);
                return false;
            }
        }

        return true;
    };

    const handleFindNearestCab = async () => {
        setError(null);

        if (!validateInputs()) {
            return;
        }

        setLoading(true);
        setResult(null);

        try {
            const response = await fetch(`${API_URL}/api/find-nearest-cab`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userLocation: {
                        latitude: parseFloat(userLocation.latitude),
                        longitude: parseFloat(userLocation.longitude)
                    },
                    cabs: cabs.map((cab, index) => ({
                        id: cab.id,
                        latitude: parseFloat(cab.latitude),
                        longitude: parseFloat(cab.longitude),
                        index: index
                    }))
                })
            });

            const data = await response.json();

            if (data.success) {
                const resultData = data.data;
                const cabIndex = resultData.nearestCab - 1;
                resultData.nearestCabOriginalId = cabs[cabIndex]?.id || resultData.nearestCab;

                if (resultData.allCabs) {
                    resultData.allCabs = resultData.allCabs.map((cppCab) => {
                        const cppIndex = cppCab.id - 1;
                        return {
                            id: cppCab.id,
                            originalId: cabs[cppIndex]?.id || cppCab.id,
                            distance: cppCab.distance
                        };
                    });
                }

                setResult(resultData);
                setError(null);
            } else {
                setError(data.error || 'Failed to execute algorithm');
            }
        } catch (err) {
            setError('Failed to connect to backend server. Please ensure the server is running on port 5000.');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setUserLocation({ latitude: '', longitude: '' });
        setCabs([{ id: 1, latitude: '', longitude: '' }]);
        setResult(null);
        setError(null);
    };

    const loadSampleData = async () => {
        const sampleUserLocation = { latitude: '28.7041', longitude: '77.1025' };
        const sampleCabs = [
            { id: 1, latitude: '28.6519', longitude: '77.2315' },
            { id: 2, latitude: '28.7305', longitude: '77.1150' },
            { id: 3, latitude: '28.5355', longitude: '77.3910' },
            { id: 4, latitude: '28.6800', longitude: '77.0690' }
        ];

        setUserLocation(sampleUserLocation);
        setCabs(sampleCabs);
        setError(null);

        setLoading(true);
        setResult(null);

        try {
            const response = await fetch(`${API_URL}/api/find-nearest-cab`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userLocation: {
                        latitude: parseFloat(sampleUserLocation.latitude),
                        longitude: parseFloat(sampleUserLocation.longitude)
                    },
                    cabs: sampleCabs.map((cab, index) => ({
                        id: cab.id,
                        latitude: parseFloat(cab.latitude),
                        longitude: parseFloat(cab.longitude),
                        index: index
                    }))
                })
            });

            const data = await response.json();

            if (data.success) {
                const resultData = data.data;
                const cabIndex = resultData.nearestCab - 1;
                resultData.nearestCabOriginalId = sampleCabs[cabIndex]?.id || resultData.nearestCab;

                if (resultData.allCabs) {
                    resultData.allCabs = resultData.allCabs.map((cppCab) => {
                        const cppIndex = cppCab.id - 1;
                        return {
                            id: cppCab.id,
                            originalId: sampleCabs[cppIndex]?.id || cppCab.id,
                            distance: cppCab.distance
                        };
                    });
                }

                setResult(resultData);
                setError(null);
            } else {
                setError(data.error || 'Failed to execute algorithm');
            }
        } catch (err) {
            setError('Failed to connect to backend server. Please ensure the server is running on port 5000.');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    }; return (
        <div className="app">
            <Header />

            <main className="app-main">
                {error && (
                    <div className="error-banner">
                        <p>{error}</p>
                    </div>
                )}

                <div className="app-grid">
                    <InputPanel
                        userLocation={userLocation}
                        setUserLocation={setUserLocation}
                        cabs={cabs}
                        onAddCab={handleAddCab}
                        onRemoveCab={handleRemoveCab}
                        onCabChange={handleCabChange}
                        onFindNearestCab={handleFindNearestCab}
                        onReset={handleReset}
                        onLoadSample={loadSampleData}
                        loading={loading}
                    />

                    <MapVisualization
                        userLocation={userLocation}
                        cabs={cabs}
                        result={result}
                    />
                </div>

                {loading && (
                    <div className="card loading-card">
                        <div className="loading-content">
                            <Loader2 className="loading-icon" />
                            <p>Running Dijkstra's algorithm...</p>
                        </div>
                    </div>
                )}

                {result && !loading && (
                    <div className="results-section">
                        <ResultPanel result={result} />
                        <ConsoleOutput output={result.rawOutput} result={result} />
                    </div>
                )}

                {!result && !loading && (
                    <div className="card empty-state">
                        <Navigation className="empty-icon" />
                        <h3>Ready to find the nearest cab</h3>
                        <p>Enter your location and cab coordinates, then click "Find Nearest Cab"</p>
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;
