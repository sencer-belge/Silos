import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  status?: 'active' | 'normal';
  color?: 'blue' | 'green' | 'orange' | 'red';
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, unit, status, color = 'blue' }) => {
  const getStatusColor = () => {
    if (status === 'active') return 'bg-blue-500';
    return 'bg-gray-300';
  };

  const getTextColor = () => {
    switch (color) {
      case 'green': return 'text-green-600';
      case 'orange': return 'text-orange-600';
      case 'red': return 'text-red-600';
      default: return 'text-blue-600';
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center space-x-2 mb-2">
        {status && (
          <div className={`w-3 h-3 rounded-full ${getStatusColor()}`} />
        )}
        <h3 className="text-sm font-medium text-gray-600">{title}:</h3>
      </div>
      <div className="flex items-baseline space-x-1">
        <span className={`text-2xl font-bold ${getTextColor()}`}>{value}</span>
        {unit && <span className="text-sm text-gray-500">{unit}</span>}
      </div>
    </div>
  );
};

interface MetricsGridProps {
  aerationStatus: boolean;
  moisture: number;
  temperature: number;
  outdoorTemp: number;
  cropLevel: number;
}

const MetricsGrid: React.FC<MetricsGridProps> = ({
  aerationStatus,
  moisture,
  temperature,
  outdoorTemp,
  cropLevel
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 p-4">
      <MetricCard
        title="Havalandırma"
        value={aerationStatus ? "AÇIK" : "KAPALI"}
        status={aerationStatus ? 'active' : undefined}
        color="blue"
      />
      <MetricCard
        title="Nem"
        value={moisture}
        unit="%"
        color="blue"
      />
      <MetricCard
        title="Silo Sıcaklık"
        value={temperature}
        unit="°C"
        color="blue"
      />
      <MetricCard
        title="Ortam Sıcaklığı"
        value={outdoorTemp}
        unit="°C"
        color="orange"
      />
      <MetricCard
        title="Doluluk Seviyesi"
        value={cropLevel}
        unit="%"
        color="green"
      />
    </div>
  );
};

export default MetricsGrid;