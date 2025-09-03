import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const mockMoistureData = [
  { time: '06:00', value: 65 },
  { time: '07:00', value: 68 },
  { time: '08:00', value: 62 },
  { time: '09:00', value: 58 },
  { time: '10:00', value: 55 },
  { time: '11:00', value: 52 },
  { time: '12:00', value: 58 },
  { time: '13:00', value: 65 },
  { time: '14:00', value: 72 },
  { time: '15:00', value: 68 },
  { time: '16:00', value: 65 },
  { time: '17:00', value: 62 },
  { time: '18:00', value: 58 },
];

const MoistureChart: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Nem</h3>
          <p className="text-sm text-gray-600">Canlı - Bugün</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full" />
          <span className="text-sm text-gray-600">Doluluk Seviyesi: 63.86%</span>
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockMoistureData}>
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
              domain={[40, 80]}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#3B82F6" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#3B82F6' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MoistureChart;