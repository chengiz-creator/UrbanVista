import React from 'react';
import { Building2 } from 'lucide-react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center">
      <Building2 className="text-secondary-500 mr-2" size={32} />
      <div>
        <h1 className="text-2xl font-bold tracking-wide text-primary-500">
          Urban<span className="text-secondary-500">Vistaa</span>
        </h1>
        <p className="text-xs text-gray-500 tracking-wider -mt-1">PREMIUM REAL ESTATE</p>
      </div>
    </div>
  );
};

export default Logo;