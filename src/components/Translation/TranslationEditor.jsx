import React, { useState } from 'react';
import { Save, CheckCircle, AlertCircle, HelpCircle } from 'lucide-react';
import Button from '../Shared/Button';
import Card from '../Shared/Card';

const TranslationEditor = ({ suttaTitle, segments, onSave }) => {
  // Mock State for draft
  const [translations, setTranslations] = useState({});

  const handleInputChange = (id, value) => {
    setTranslations(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSave = () => {
    console.log("Saving draft:", translations);
    onSave();
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
      
      {/* Main Editor Area */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Translating: {suttaTitle}</h1>
            <p style={{ color: 'var(--color-text-muted)' }}>Target Language: <strong>English</strong></p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Button variant="outline" onClick={handleSave} style={{ gap: '0.5rem' }}>
              <Save size={18} /> Save Draft
            </Button>
            <Button style={{ gap: '0.5rem' }} onClick={handleSave}>
              <CheckCircle size={18} /> Submit for Review
            </Button>
          </div>
        </div>

        <Card style={{ padding: 0 }}>
          {segments.map((seg) => (
             <div key={seg.id} style={{ borderBottom: '1px solid var(--color-border)', padding: '1.5rem' }}>
                <div style={{ marginBottom: '0.5rem', color: 'var(--color-primary)', fontFamily: 'var(--font-serif)' }}>
                  <span style={{ fontSize: '0.8rem', color: '#9ca3af', marginRight: '0.5rem', userSelect: 'none' }}>{seg.id}</span>
                  {seg.pali}
                </div>
                <textarea
                  placeholder="Enter translation here..."
                  value={translations[seg.id] || ''}
                  onChange={(e) => handleInputChange(seg.id, e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '0.375rem',
                    border: '1px solid var(--color-border)',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1rem',
                    minHeight: '80px',
                    resize: 'vertical',
                    backgroundColor: '#fff'
                  }}
                />
             </div>
          ))}
        </Card>
      </div>

      {/* Sidebar: Guidelines & Helper */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <Card style={{ backgroundColor: '#eef2ff', borderColor: '#c7d2fe' }}>
           <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#3730a3', marginBottom: '1rem' }}>
             <AlertCircle size={20} /> Guidelines
           </h3>
           <ul style={{ paddingLeft: '1.25rem', fontSize: '0.9rem', color: '#4338ca', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
             <li>Translate the <strong>meaning</strong>, not just words.</li>
             <li>Maintain a neutral, objective tone.</li>
             <li>Do not add personal interpretations.</li>
             <li>Reference the dictionary for specific terms.</li>
           </ul>
        </Card>

        <Card>
           <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
             <HelpCircle size={20} /> Glossary
           </h3>
           <div style={{ fontSize: '0.9rem' }}>
             <div style={{ marginBottom: '0.5rem' }}>
               <strong>Bhagavā</strong>: The Blessed One / The Buddha
             </div>
             <div style={{ marginBottom: '0.5rem' }}>
               <strong>Bhikkhu</strong>: Mendicant / Monk
             </div>
             <div>
               <strong>Sāvatthi</strong>: A city in ancient India
             </div>
           </div>
        </Card>
      </div>

    </div>
  );
};

export default TranslationEditor;
