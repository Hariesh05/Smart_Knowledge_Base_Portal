import React from 'react';

const Loader: React.FC<{className?: string}> = ({ className }) => (
  <div className={`flex items-center justify-center ${className || ''}`}>
    <div className="animate-pulse p-4">
      <div className="h-4 bg-slate-200 rounded w-48 mb-2"></div>
      <div className="h-4 bg-slate-200 rounded w-32"></div>
    </div>
  </div>
);

export default Loader;
