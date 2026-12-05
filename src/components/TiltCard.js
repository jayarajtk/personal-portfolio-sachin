import React from 'react';
import useTilt from '../hooks/useTilt';

/** Glass card that tilts in 3D toward the pointer, with a moving light glare. */
const TiltCard = ({ as: Tag = 'div', className = '', max = 8, children, ...rest }) => {
  const { ref, onPointerMove, onPointerLeave } = useTilt({ max });

  return (
    <Tag
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`tilt glass-card relative ${className}`}
      {...rest}
    >
      {children}
      <span className="tilt-glare" aria-hidden="true" />
    </Tag>
  );
};

export default TiltCard;
