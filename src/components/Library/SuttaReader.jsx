import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Settings, Info, Share2, ArrowLeft } from 'lucide-react';
import Button from '../Shared/Button';
import Card from '../Shared/Card';

const SuttaReader = () => {
  const { suttaId, nikayaId, pitakaId } = useParams();
  const [showPali, setShowPali] = useState(true);

  // Mock Text Data
  const mockText = [
    { id: 1, pali: "Evaṃ me sutaṃ—", trans: "Thus have I heard—" },
    { id: 2, pali: "ekaṃ samayaṃ bhagavā sāvatthiyaṃ viharati jetavane anāthapiṇḍikassa ārāme.", trans: "at one time the Buddha was staying at Savatthi in the Jeta Grove, Anathapindika's Monastery." },
    { id: 3, pali: "Tatra kho bhagavā bhikkhū āmantesi: 'Bhikkhavo'ti.", trans: "There the Buddha addressed the mendicants: 'Mendicants!'" },
    { id: 4, pali: "'Bhadante'ti te bhikkhū bhagavato paccassosuṃ.", trans: "'Venerable sir,' they replied." },
    { id: 5, pali: "Bhagavā etadavoca:", trans: "The Buddha said this:" }
  ];

  return (
    <div>
      {/* Header / Tools */}
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Link to={`/library/${pitakaId}/${nikayaId}`}>
              <Button variant="ghost" size="sm"><ArrowLeft size={18} /> Back</Button>
            </Link>
            <div>
               <h1 style={{ fontSize: '1.5rem', margin: 0 }}>{suttaId.replace('-', ' ').toUpperCase()}</h1>
               <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>MN 1 (Example) • Translated by Bhikkhu Sujato</span>
            </div>
         </div>
         <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Button variant="outline" size="sm" onClick={() => setShowPali(!showPali)}>
               {showPali ? 'Hide Pali' : 'Show Pali'}
            </Button>
            <Button variant="ghost" size="sm"><Settings size={18} /></Button>
            <Button variant="ghost" size="sm"><Info size={18} /></Button>
            <Button variant="ghost" size="sm"><Share2 size={18} /></Button>
         </div>
      </div>

      {/* Content */}
      <Card style={{ padding: '0', overflow: 'hidden' }}>
        {mockText.map((segment) => (
          <div 
            key={segment.id} 
            style={{ 
              display: 'flex', 
              borderBottom: '1px solid var(--color-border)',
              ':hover': { backgroundColor: '#f8f9fa' }
            }}
          >
             {/* Pali Column */}
             {showPali && (
               <div style={{ 
                 flex: 1, 
                 padding: '1.5rem', 
                 borderRight: '1px solid var(--color-border)',
                 fontFamily: 'var(--font-serif)',
                 color: 'var(--color-primary-light)',
                 backgroundColor: 'var(--color-bg-main)'
               }}>
                 <span style={{ fontSize: '0.8rem', color: '#9ca3af', marginRight: '0.5rem', userSelect: 'none' }}>{segment.id}</span>
                 {segment.pali}
               </div>
             )}
             
             {/* Translation Column */}
             <div style={{ flex: 1, padding: '1.5rem', fontFamily: 'var(--font-serif)' }}>
               {/* Mobile/Single view logic could go here if we hid pali completely */}
               {segment.trans}
             </div>
          </div>
        ))}
      </Card>
      
      <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
         <p>End of Sutta.</p>
      </div>
    </div>
  );
};

export default SuttaReader;
