import React from 'react';

export const SaturnLogo: React.FC<{ className?: string }> = ({ className = "h-7" }) => {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <img src="/saturn(transparent).png" alt="Saturn Logo" className="h-full w-auto object-contain" />
    </div>
  );
};
