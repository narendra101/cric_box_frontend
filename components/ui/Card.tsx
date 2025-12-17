/**
 * Reusable Card Component for auth pages and containers
 */

import React, { ReactNode } from "react";

export interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  description?: string;
}

const Card: React.FC<CardProps> = ({
  children,
  className = "",
  title,
  description,
}) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-lg border border-gray-200 p-6 ${className}`}
    >
      {title && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          {description && (
            <p className="mt-2 text-sm text-gray-600">{description}</p>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;

