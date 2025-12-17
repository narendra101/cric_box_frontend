/**
 * Reusable Input Component with error states
 */

import React, { InputHTMLAttributes, forwardRef } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = "", ...props }, ref) => {
    const inputClasses = `
      w-full px-4 py-2 rounded-lg border
      transition-colors duration-200
      ${
        error
          ? "border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200"
          : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      }
      disabled:bg-gray-100 disabled:cursor-not-allowed
      ${className}
    `;

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
          </label>
        )}
        <input ref={ref} className={inputClasses} {...props} />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        {!error && helperText && (
          <p className="mt-1 text-sm text-gray-500">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;

