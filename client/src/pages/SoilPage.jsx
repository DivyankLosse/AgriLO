import React, { useCallback, useEffect, useRef, useState } from 'react';
import api from '../services/api';

const READINGS = [
    { key: 'nitrogen', label: 'Nitrogen', unit: 'mg/kg', icon: 'N', color: 'text-blue-500', bg: 'bg-blue-50' },
    { key: 'phosphorus', label: 'Phosphorus', unit: 'mg/kg', icon: 'P', color: 'text-orange-500', bg: 'bg-orange-50' },
    { key: 'potassium', label: 'Potassium', unit: 'mg/kg', icon: 'K', color: 'text-purple-500', bg: 'bg-purple-50' },
    { key: 'ph', label: 'pH Level', unit: 'pH', icon: 'science', color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { key: 'moisture', label: 'Moisture', unit: '%', icon: 'water_drop', color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { key: 'temperature', label: 'Temperature', unit: '°C', icon: 'thermostat', color: 'text-red-500', bg: 'bg-red-50' },
];

const RAINFALL_DEFAULT = 100;

const SoilPage = () => {
    const [isLiveSync, setIsLiveSync] = useState(true);
    const [reading, setReading] = useState(null);
    const [noData, setNoData] = useState(false);
    const [loading, setLoading] = useState(false);
    const [analysis, setAnalysis] = useState(null);
    const [error, setError] = useState('');
    const lastSyncRef = useRef(null);

    const performAnalysis = useCallback(async (data) => {
        setLoading(true);
        setError('');
        try {
            const payload = {
                nitrogen: parseInt(data.nitrogen, 10),
                phosphorus: parseInt(data.phosphorus, 10),
                potassium: parseInt(data.potassium, 10),
                ph: parseFloat(data.ph),
                moisture: parseFloat(data.moisture),
                temperature: parseFloat(data.temperature),
                rainfall: RAINFALL_DEFAULT,
            };
            const response = await api.post('/analysis/soil/analyze', payload);
            setAnalysis(response.data.data);
        } catch (err) {
            console.error('Soil analysis failed', err);
            setError('We could not analyze this reading. Try again in a moment.');
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchSensorData = useCallback(async () => {
        try {
            const response = await api.get('/soil/latest');
            const data = response.data;
            setNoData(false);
            setError('');
            setReading(data);

            const signature = JSON.stringify(data);
            if (signature !== lastSyncRef.current) {
                lastSyncRef.current = signature;
                performAnalysis(data);
            }
        } catch (err) {
            if (err.response?.status === 404) {
                setNoData(true);
                setReading(null);
                return;
            }
            console.error('Failed to fetch sensor data', err);
            setError('Could not reach the sensor feed. Check your connection and try again.');
        }
    }, [performAnalysis]);

    useEffect(() => {
        if (!isLiveSync) return undefined;
        fetchSensorData();
        const interval = setInterval(fetchSensorData, 5000);
        return () => clearInterval(interval);
    }, [isLiveSync, fetchSensorData]);

    return (
        <div className="flex flex-col gap-8 max-w-6xl mx-auto w-full pb-10">
            <div className="text-center md:text-left">
                <h1 className="text-3xl font-display font-semibold text-text-main dark:text-white tabular-nums leading-tight tracking-[-0.033em]">
                    Soil Monitor
                </h1>
                <p className="text-text-light dark:text-text-secondary-dark mt-2">
                    Readings from your soil sensor, refreshed every 5 seconds while live sync is on.
                </p>
            </div>

            <section className="p-8 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <h2 className="text-xl font-bold text-text-main dark:text-white tracking-tight">Sensor readings</h2>
                    <button
                        type="button"
                        onClick={() => setIsLiveSync((on) => !on)}
                        aria-pressed={isLiveSync}
                        className="flex items-center gap-2 px-4 py-2 rounded border text-xs font-black uppercase tracking-widest focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        {isLiveSync ? 'Live sync on' : 'Live sync paused'}
                    </button>
                </div>

                {error && (
                    <p role="alert" className="mb-6 rounded-xl bg-red-50 text-red-700 px-4 py-3 text-sm">{error}</p>
                )}

                {noData && !error && (
                    <p className="mb-6 rounded bg-background-light dark:bg-white/5 border border-border-light px-4 py-3 text-sm text-text-light">
                        No sensor readings yet. Readings appear here once the sensor starts sending data.
                    </p>
                )}

                {!reading && !noData && !error && (
                    <p className="mb-6 text-sm text-text-light" role="status">Loading readings…</p>
                )}

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {READINGS.map((item) => {
                        const value = reading?.[item.key];
                        return (
                            <div key={item.key} className="p-6 rounded bg-background-light dark:bg-white/5 border border-border-light">
                                <div className="flex items-center justify-between mb-4">
                                    <span className={`size-10 rounded-xl ${item.bg} flex items-center justify-center font-bold ${item.color}`}>
                                        {item.icon.length > 1 ? <span className="material-symbols-outlined">{item.icon}</span> : item.icon}
                                    </span>
                                    <span className="text-[10px] font-black text-text-light uppercase tracking-tighter opacity-50">{item.unit}</span>
                                </div>
                                <h3 className="text-sm font-bold text-text-light mb-1">{item.label}</h3>
                                <p className="text-3xl font-display font-semibold text-text-main dark:text-white tabular-nums">
                                    {value === undefined || value === null ? '—' : value}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {loading && <p className="mt-6 text-sm text-text-light" role="status">Analyzing latest reading…</p>}

                {analysis && !loading && (
                    <pre className="mt-6 overflow-x-auto rounded bg-background-light dark:bg-white/5 border border-border-light p-4 text-xs text-text-main dark:text-white">
                        {JSON.stringify(analysis, null, 2)}
                    </pre>
                )}
            </section>
        </div>
    );
};

export default SoilPage;
