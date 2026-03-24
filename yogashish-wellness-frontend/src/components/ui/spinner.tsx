// components/ui/Spinner.tsx
import React from 'react';

interface SpinnerProps {
  size?: number; // optional size in pixels
  colorClass?: string; // optional Tailwind color class for top border
}

const Spinner: React.FC<SpinnerProps> = ({ size = 8, colorClass = 'border-t-accent' }) => {
  const sizePx = `${size}rem`; // Tailwind uses rem sizing
  return (
    <div className="flex justify-center items-center py-4">
    <div className="w-8 h-8 border-4 border-t-accent border-gray-200 rounded-full animate-spin"></div>
  </div>
  );
};

export {Spinner};