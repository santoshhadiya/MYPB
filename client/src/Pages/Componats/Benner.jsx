import React from 'react';

const Benner = ({ img_link }) => {
  if (!img_link) return null;

  return (
    <div className="w-full overflow-hidden bg-gray-100">
      <img 
        src={img_link} 
        alt="Banner" 
        className="w-full h-auto max-h-[300px] md:max-h-[500px] object-cover block"
      />
    </div>
  );
};

export default Benner;