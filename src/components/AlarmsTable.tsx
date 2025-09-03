import React from 'react';
import { Search, Filter, Download, MoreHorizontal, Check, X } from 'lucide-react';

interface Alarm {
  id: string;
  createdTime: string;
  originator: string;
  type: string;
  severity: 'Critical' | 'Warning' | 'Info';
  status: 'Cleared' | 'Active' | 'Acknowledged';
}

const mockAlarms: Alarm[] = [
  {
    id: '1',
    createdTime: '2025-09-01 15:03:26',
    originator: 'Silo-0005',
    type: 'Silo Kapağı Açık',
    severity: 'Critical',
    status: 'Active'
  },
  {
    id: '2',
    createdTime: '2025-09-01 15:03:26',
    originator: 'Silo-0005',
    type: 'Enerji Kesintisi',
    severity: 'Info',
    status: 'Cleared'
  }
];

const AlarmsTable: React.FC = () => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-red-600 bg-red-50';
      case 'Warning': return 'text-yellow-600 bg-yellow-50';
      case 'Info': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Cleared': return 'text-green-600 bg-green-50';
      case 'Active': return 'text-red-600 bg-red-50';
      case 'Acknowledged': return 'text-yellow-600 bg-yellow-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Alarmlar</h3>
            <p className="text-sm text-gray-600">Canlı - Bugün</p>
          </div>
          <div className="flex items-center space-x-2">
            <Search className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700 transition-colors" />
            <Filter className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700 transition-colors" />
            <Download className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700 transition-colors" />
            <MoreHorizontal className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700 transition-colors" />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <input type="checkbox" className="rounded border-gray-300" />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Alarm Zamanı ↓
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Silo Cihaz No
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Alarm Tipi
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Aciliyet
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Durum
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Aksiyonlar
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {mockAlarms.map((alarm) => (
              <tr key={alarm.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{alarm.createdTime}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{alarm.originator}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{alarm.type}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(alarm.severity)}`}>
                    {alarm.severity}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(alarm.status)}`}>
                    {alarm.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600 cursor-pointer hover:text-green-800 transition-colors" />
                    <X className="w-4 h-4 text-red-600 cursor-pointer hover:text-red-800 transition-colors" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {mockAlarms.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          <p>Gösterilecek Alarm Yok</p>
        </div>
      )}
    </div>
  );
};

export default AlarmsTable;