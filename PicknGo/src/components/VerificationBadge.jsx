import React from 'react';

const VerificationBadge = ({ verificationProgress, isFullyVerified, size = "medium" }) => {
  const sizeClasses = {
    small: "w-6 h-6 text-xs",
    medium: "w-8 h-8 text-sm",
    large: "w-12 h-12 text-base"
  };

  if (isFullyVerified) {
    return (
      <div className={`inline-flex items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white ${sizeClasses[size]}`}>
        ✓
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center justify-center rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white ${sizeClasses[size]}`}>
      {Math.round(verificationProgress)}%
    </div>
  );
};

export default VerificationBadge;