import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const mockTemperatureData = [
  { time: '06:00', indoor: 24, outdoor: 28 },
  { time: '07:00', indoor: 25, outdoor: 30 },
  { time: '08:00', indoor: 26, outdoor: 32 },
  { time: '09:00', indoor: 27, outdoor: 34 },
  { time: '10:00', indoor: 28, outdoor: 36 },
  { time: '11:00', indoor: 29, outdoor: 38 },
  { time: '12:00', indoor: 30, outdoor: 40 },
  { time: '13:00', indoor: 29, outdoor: 39 },
  { time: '14:00', indoor: 28, outdoor: 37 },
  { time: '15:00', indoor: 27, outdoor: 35 },
  { time: '16:00', indoor: 26, outdoor: 33 },
  { time: '17:00', indoor: 25, outdoor: 31 },
  { time: '18:00', indoor: 24, outdoor: 29 },
];

const TemperatureChart: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Silo Sıcaklığı</h3>
          <p className="text-sm text-gray-600">Canlı - Bugün</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full" />
            <span className="text-sm text-gray-600">İç Sıcaklık</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full" />
            <span className="text-sm text-gray-600">Dış Sıcaklık</span>
          </div>
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockTemperatureData}>
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
              domain={[20, 45]}
            />
            <Line 
              type="monotone" 
              dataKey="indoor" 
              stroke="#3B82F6" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#3B82F6' }}
            />
            <Line 
              type="monotone" 
              dataKey="outdoor" 
              stroke="#EF4444" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#EF4444' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TemperatureChart;