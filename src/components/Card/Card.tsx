
import React from 'react';
import './Card.scss';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({
  children,
  className = '',
}: CardProps) => {
  return (
    <div className={`shop-card ${className}`}>
      {children}
    </div>
  );
};
