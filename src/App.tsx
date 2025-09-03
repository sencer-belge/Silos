import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import DeviceInfo from './components/DeviceInfo';
import MetricsGrid from './components/MetricsGrid';
import CropLevelChart from './components/CropLevelChart';
import MoistureChart from './components/MoistureChart';
import TemperatureChart from './components/TemperatureChart';
import MapView from './components/MapView';
import AlarmsTable from './components/AlarmsTable';

function App() {
  const [aerationEnabled, setAerationEnabled] = useState(true);
  const [metrics, setMetrics] = useState({
    moisture: 63,
    temperature: 27.2,
    outdoorTemp: 34.6,
    cropLevel: 67.6
  });

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        moisture: prev.moisture + (Math.random() - 0.5) * 2,
        temperature: prev.temperature + (Math.random() - 0.5) * 0.5,
        outdoorTemp: prev.outdoorTemp + (Math.random() - 0.5) * 1,
        cropLevel: Math.max(0, Math.min(100, prev.cropLevel + (Math.random() - 0.5) * 1))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleAerationToggle = () => {
    setAerationEnabled(!aerationEnabled);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        currentDevice="Silo-0005"
        aerationEnabled={aerationEnabled}
        onAerationToggle={handleAerationToggle}
      />
      
      <DeviceInfo 
        deviceName="TMO-TOBB Lidaş"
        deviceId="Silo-0005"
      />

      <MetricsGrid 
        aerationStatus={aerationEnabled}
        moisture={Math.round(metrics.moisture * 10) / 10}
        temperature={Math.round(metrics.temperature * 10) / 10}
        outdoorTemp={Math.round(metrics.outdoorTemp * 10) / 10}
        cropLevel={Math.round(metrics.cropLevel * 10) / 10}
      />

      <div className="p-4 space-y-6">
        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CropLevelChart />
          <MoistureChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TemperatureChart />
          <MapView />
        </div>

        {/* Alarms Table */}
        <AlarmsTable />
      </div>
    </div>
  );
}

export default App;