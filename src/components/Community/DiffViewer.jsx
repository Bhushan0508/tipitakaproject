import React from 'react';
import Card from '../Shared/Card';

const DiffViewer = ({ change }) => {
  if (!change) return null;

  return (
    <Card style={{ padding: '0', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
      <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', borderBottom: '1px solid var(--color-border)', fontSize: '0.9rem', fontWeight: 600 }}>
         Comparing Version {change.version - 1} vs Version {change.version}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
         <div style={{ padding: '1.5rem', borderRight: '1px solid var(--color-border)', backgroundColor: '#fff0f0' }}>
            <div style={{ color: '#c0392b', marginBottom: '0.5rem', fontSize: '0.8rem' }}>PREVIOUS</div>
            <p style={{ fontFamily: 'var(--font-serif)' }}>{change.prevContent}</p>
         </div>
         <div style={{ padding: '1.5rem', backgroundColor: '#f0fff4' }}>
            <div style={{ color: '#27ae60', marginBottom: '0.5rem', fontSize: '0.8rem' }}>NEW</div>
            <p style={{ fontFamily: 'var(--font-serif)' }}>{change.newContent}</p>
         </div>
      </div>
    </Card>
  );
};

export default DiffViewer;
