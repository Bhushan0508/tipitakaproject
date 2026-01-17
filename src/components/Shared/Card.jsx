import React from 'react';

const Card = ({ children, className = '', style = {}, ...props }) => {
  const cardStyles = {
    backgroundColor: 'var(--color-bg-paper)',
    borderRadius: '0.5rem',
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid var(--color-border)',
    padding: '1.5rem',
    ...style,
  };

  return (
    <div style={cardStyles} className={className} {...props}>
      {children}
    </div>
  );
};

export default Card;
