import React from 'react';
import { X } from 'lucide-react';

const Modal = ({ 
  isOpen, 
  onClose, 
  size = 'md', 
  title, 
  children, 
  showCloseButton = true,
  closeOnOverlayClick = true 
}) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl'
  };

  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-opacity-60 "
      onClick={handleOverlayClick} 
    >
      <div className={`bg-white rounded-lg shadow-xl w-full ${sizeClasses[size]} transform duration-300 ease-out `}>
     
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between p-3  border-b bg border-gray-200">
            {title && <h3 className="text-lg font-semibold  text-gray-900">{title}</h3>}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors duration-200"
              >
                <X size={20} className="text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>
        )}
        
       
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;