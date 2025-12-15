import React from 'react';

interface SectionTitleProps {
  heading: string;
  subheading?: string;
  light?: boolean;
  align?: 'left' | 'center' | 'right';
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  heading,
  subheading,
  light = false,
  align = 'center',
}) => {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <div className={`mb-10 ${alignClass[align]}`}>
      <h2 className={`text-3xl font-bold tracking-wide relative inline-block pb-3 ${light ? 'text-white' : 'text-primary-500'}`}>
        {heading}
        <span className="absolute bottom-0 left-0 w-12 h-1 bg-secondary-500"></span>
        {align === 'center' && <span className="absolute bottom-0 right-0 w-12 h-1 bg-secondary-500"></span>}
      </h2>
      {subheading && (
        <p className={`mt-3 text-lg ${light ? 'text-gray-200' : 'text-gray-600'}`}>
          {subheading}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;