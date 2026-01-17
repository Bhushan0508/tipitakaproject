import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Book, ChevronRight, FileText } from 'lucide-react';
import Card from '../Shared/Card';
import Button from '../Shared/Button';
import tipitakaData from '../../data/tipitaka_structure.json';

// Breadcrumbs Helper Component
const Breadcrumbs = ({ currentPitaka, currentNikaya }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
    <Link to="/library" style={{ textDecoration: 'underline' }}>Library</Link>
    {currentPitaka && (
      <>
        <ChevronRight size={16} />
        <Link to={`/library/${currentPitaka.id}`} style={{ textDecoration: 'underline' }}>{currentPitaka.name}</Link>
      </>
    )}
    {currentNikaya && (
      <>
        <ChevronRight size={16} />
        <span>{currentNikaya.name}</span>
      </>
    )}
  </div>
);

const LibraryBrowser = () => {
  const { pitakaId, nikayaId } = useParams();

  // Helper to find current Pitaka and Nikaya
  const currentPitaka = pitakaId ? tipitakaData.pitakas.find(p => p.id === pitakaId) : null;
  const currentNikaya = nikayaId && currentPitaka ? currentPitaka.nikayas.find(n => n.id === nikayaId) : null;

  // 1. View: List of Suttas (Mock)
  if (currentNikaya) {
    return (
      <div>
        <Breadcrumbs currentPitaka={currentPitaka} currentNikaya={currentNikaya} />
        <h1 style={{ marginBottom: '1rem' }}>{currentNikaya.name}</h1>
        <p style={{ marginBottom: '2rem', color: 'var(--color-text-muted)' }}>Select a text to read or translate.</p>
        
        <div style={{ display: 'grid', gap: '1rem' }}>
          {[1, 2, 3, 4, 5].map(i => (
            <Card key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <FileText size={20} color="var(--color-text-muted)" />
                <div>
                  <h3 style={{ fontSize: '1.1rem' }}>{currentNikaya.id === 'digha' ? `DN ${i}: Example Sutta ${i}` : `Text ${i}`}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Pali Title: Sutta {i}</p>
                </div>
              </div>
              <Link to={`/library/${currentPitaka.id}/${currentNikaya.id}/sutta-${i}`}>
                 <Button variant="outline" size="sm">Read</Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // 2. View: List of Nikayas
  if (currentPitaka) {
    return (
      <div>
        <Breadcrumbs currentPitaka={currentPitaka} currentNikaya={currentNikaya} />
        <h1 style={{ marginBottom: '1rem' }}>{currentPitaka.name}</h1>
        <p style={{ marginBottom: '2rem', color: 'var(--color-text-muted)' }}>{currentPitaka.description}</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
          {currentPitaka.nikayas.map(nikaya => (
            <Link key={nikaya.id} to={`/library/${currentPitaka.id}/${nikaya.id}`}>
               <Card style={{ height: '100%', transition: 'transform 0.2s', ':hover': { transform: 'translateY(-2px)' } }}>
                  <h3 style={{ marginBottom: '0.5rem' }}>{nikaya.name}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{nikaya.paliName}</p>
               </Card>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  // 3. View: List of Pitakas (Home for Library)
  return (
    <div>
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Tipitaka Library</h1>
      <div style={{ display: 'grid', gap: '2rem' }}>
        {tipitakaData.pitakas.map(pitaka => (
          <Card key={pitaka.id} style={{ display: 'flex', gap: '1.5rem', padding: '2rem', alignItems: 'flex-start' }}>
            <div style={{ padding: '1rem', backgroundColor: 'var(--color-bg-main)', borderRadius: '50%' }}>
               <Book size={32} color="var(--color-primary)" />
            </div>
            <div style={{ flex: 1 }}>
               <h2 style={{ marginBottom: '0.5rem', color: 'var(--color-primary)' }}>{pitaka.name}</h2>
               <p style={{ marginBottom: '0.5rem', fontStyle: 'italic', fontWeight: 500 }}>{pitaka.paliName}</p>
               <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>{pitaka.description}</p>
               <Link to={`/library/${pitaka.id}`}>
                 <Button variant="secondary">Browse Collection</Button>
               </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default LibraryBrowser;
