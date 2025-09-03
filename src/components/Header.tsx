import React from 'react';
import { ChevronRight, Settings } from 'lucide-react';

interface HeaderProps {
  currentDevice: string;
  aerationEnabled: boolean;
  onAerationToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentDevice, aerationEnabled, onAerationToggle }) => {
  return (
    <header className="bg-teal-600 text-white px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold">LDBS Dashboard</h1>
          <nav className="flex items-center space-x-2 text-teal-100">
            <span>Silos Monitoring</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white font-medium">{currentDevice}</span>
          </nav>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium">Havalandırma </span>
            <div className="flex items-center space-x-2">
              <span className={`text-sm ${!aerationEnabled ? 'text-white' : 'text-teal-200'}`}>
                Havalandırma Kapalı
              </span>
              <button
                onClick={onAerationToggle}
                className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
                  aerationEnabled ? 'bg-blue-500' : 'bg-gray-400'
                }`}
              >
                <div
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-200 ${
                    aerationEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
              <span className={`text-sm ${aerationEnabled ? 'text-white' : 'text-teal-200'}`}>
                Havalandırma Açık
              </span>
            </div>
          </div>
          <Settings className="w-5 h-5 text-teal-100 cursor-pointer hover:text-white transition-colors" />
        </div>
      </div>
    </header>
  );
};

export default Header;