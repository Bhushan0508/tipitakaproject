import React from 'react';
import { History, User, Clock, ArrowRight } from 'lucide-react';
import Card from '../Shared/Card';
import Button from '../Shared/Button';

const ChangeFeed = ({ changes, onViewDiff }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {changes.map((change) => (
        <Card key={change.id} style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{change.sutta}</span>
              <span style={{ fontSize: '0.8rem', padding: '0.1rem 0.5rem', borderRadius: '1rem', backgroundColor: '#e2e8f0' }}>
                {change.language}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
               <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><User size={14} /> {change.user}</span>
               <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={14} /> {change.time}</span>
               <span>{change.summary}</span>
            </div>
          </div>
          <div>
            <Button variant="outline" size="sm" onClick={() => onViewDiff(change)}>
               Review
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default ChangeFeed;
