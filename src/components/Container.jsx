import React from 'react';

/**
 * Container component
 * Provides consistent maximum width and responsive horizontal padding.
 */
export default function Container({ children, className = '', ...props }) {
  return (
    <div
      className={`w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
