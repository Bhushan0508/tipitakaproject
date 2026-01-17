import React, { useState } from 'react';
import ChangeFeed from '../components/Community/ChangeFeed';
import DiffViewer from '../components/Community/DiffViewer';
import Card from '../components/Shared/Card';

const Review = () => {
  const [selectedChange, setSelectedChange] = useState(null);

  const changes = [
    { 
      id: 1, 
      sutta: 'MN 1: Mulapariyaya Sutta', 
      language: 'Hindi', 
      user: 'RahulGupta', 
      time: '2 hours ago', 
      summary: 'Updated translation of segment 3',
      version: 5,
      prevContent: "तत्र भगवान् भिक्षुओं को संबोधित किया: 'भिक्षुओं!'",
      newContent: "वहाँ भगवान ने भिक्षुओं को संबोधित किया: 'भिक्षुओं!'"
    },
    { 
      id: 2, 
      sutta: 'DN 22: Mahasatipatthana Sutta', 
      language: 'English', 
      user: 'SarahJones', 
      time: '5 hours ago', 
      summary: 'Fixed typo in introduction',
      version: 12,
      prevContent: "Thus have I heard. On time the...",
      newContent: "Thus have I heard. On one time the..."
    }
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      <div>
        <h1 style={{ marginBottom: '1.5rem' }}>Recent Changes</h1>
        <ChangeFeed changes={changes} onViewDiff={setSelectedChange} />
      </div>

      <div>
        <h2 style={{ marginBottom: '1.5rem' }}>Change Details</h2>
        {selectedChange ? (
          <div>
            <DiffViewer change={selectedChange} />
             <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button style={{ padding: '0.5rem 1rem', borderRadius: '0.25rem', border: '1px solid #c0392b', color: '#c0392b', background: 'transparent', cursor: 'pointer' }}>
                   Reject
                </button>
                <button style={{ padding: '0.5rem 1rem', borderRadius: '0.25rem', border: 'none', backgroundColor: '#27ae60', color: 'white', cursor: 'pointer' }}>
                   Approve Edit
                </button>
             </div>
          </div>
        ) : (
          <Card style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            <p>Select a change from the list to view the diff.</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Review;
