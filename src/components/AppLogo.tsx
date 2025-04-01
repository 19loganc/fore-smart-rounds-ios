
import React from 'react';

interface AppLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const AppLogo: React.FC<AppLogoProps> = ({ size = 'md', showText = true }) => {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-24 w-24'
  };

  return (
    <div className="flex items-center">
      <img 
        src="/lovable-uploads/f4760ab3-0174-4cf3-a149-1298e01a4d64.png" 
        alt="Fore Logo" 
        className={sizeClasses[size]}
      />
      {showText && (
        <span className="ml-2 text-xl font-bold text-golf-green">Fore</span>
      )}
    </div>
  );
};

export default AppLogo;
