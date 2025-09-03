import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface DeviceInfoProps {
  deviceName: string;
  deviceId: string;
}

const DeviceInfo: React.FC<DeviceInfoProps> = ({ deviceName, deviceId }) => {
  return (
    <div className="bg-white p-4 border-b border-gray-200">
      <div className="flex items-center space-x-3">
        <ArrowLeft className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-800 transition-colors" />
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{deviceName}</h2>
          <p className="text-sm text-gray-600">{deviceId}</p>
        </div>
      </div>
    </div>
  );
};

export default DeviceInfo;