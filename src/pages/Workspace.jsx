import React, { useState } from 'react';
import { Book } from 'lucide-react';
import TranslationEditor from '../components/Translation/TranslationEditor';
import Card from '../components/Shared/Card';

const Workspace = () => {
  const [selectedSutta, setSelectedSutta] = useState(null);

  // Mock Data for Editor (Would come from API based on selection)
  const mockSegments = [
    { id: 1, pali: "Evaṃ me sutaṃ—" },
    { id: 2, pali: "ekaṃ samayaṃ bhagavā sāvatthiyaṃ viharati jetavane anāthapiṇḍikassa ārāme." },
    { id: 3, pali: "Tatra kho bhagavā bhikkhū āmantesi: 'Bhikkhavo'ti." },
    { id: 4, pali: "'Bhadante'ti te bhikkhū bhagavato paccassosuṃ." },
    { id: 5, pali: "Bhagavā etadavoca:" }
  ];

  if (selectedSutta) {
    return (
      <TranslationEditor 
        suttaTitle="Mn 1: Mulapariyaya Sutta" 
        segments={mockSegments}
        onSave={() => alert("Draft saved! (Mock Action)")}
      />
    );
  }

  // Selection View
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Translation Workspace</h1>
      
      <Card style={{ padding: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Select a Text to Translate</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
           <label style={{ fontWeight: 500 }}>Target Language</label>
           <select style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid var(--color-border)' }}>
             <option>English</option>
             <option>Hindi</option>
             <option>Spanish</option>
           </select>

           <label style={{ fontWeight: 500, marginTop: '1rem' }}>Select Pitaka / Text</label>
           <div style={{ display: 'grid', gap: '1rem' }}>
              {/* Simplified Selection for Demo */}
              <div 
                style={{ 
                  padding: '1rem', 
                  border: '1px solid var(--color-border)', 
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  backgroundColor: 'var(--color-bg-main)'
                }}
                onClick={() => setSelectedSutta('mn1')}
              >
                  <Book size={24} color="var(--color-primary)" />
                  <div>
                    <div style={{ fontWeight: 600 }}>MN 1: Mulapariyaya Sutta</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Majjhima Nikaya • Sutta Pitaka</div>
                  </div>
              </div>

               <div style={{ padding: '1rem', border: '1px dashed var(--color-border)', borderRadius: '0.5rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                  Browse Library to find more texts...
               </div>
           </div>
        </div>
      </Card>
      
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
         <h3>Your Active Drafts</h3>
         <p style={{ color: 'var(--color-text-muted)', fontStyle: 'italic' }}>No active drafts found.</p>
      </div>
    </div>
  );
};

export default Workspace;
