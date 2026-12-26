import React from 'react';

interface TiltCardProps {
  maxTilt?: number;
  scale?: number;
  spotlightColor?: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  children?: React.ReactNode;
}

export default function TiltCard({
  maxTilt: _maxTilt = 6,
  scale: _scale = 1.02,
  spotlightColor: _spotlightColor,
  className = '',
  onClick,
  children,
}: TiltCardProps) {
  return (
    <div
      onClick={onClick}
      className={`transition-transform duration-300 ease-out hover:-translate-y-1 ${className}`}
    >
      {children}
    </div>
  );
}
