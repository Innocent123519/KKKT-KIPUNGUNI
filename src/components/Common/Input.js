import React from 'react';

const Input = ({ 
  label, 
  error, 
  helpText,
  icon,
  className = '',
  required = false,
  ...props 
}) => {
  return (
    <div className="mb-3 sm:mb-4">
      {label && (
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2">
            {icon}
          </div>
        )}
        <input
          className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm ${
            error ? 'border-red-300' : 'border-gray-300'
          } ${icon ? 'pl-8 sm:pl-10' : ''} ${className}`}
          {...props}
        />
      </div>
      
      {error && <p className="mt-1 text-xs sm:text-sm text-red-600">{error}</p>}
      {helpText && !error && <p className="mt-1 text-xs sm:text-sm text-gray-500">{helpText}</p>}
    </div>
  );
};

export default Input;