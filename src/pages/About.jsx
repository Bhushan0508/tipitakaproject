import React from 'react';
import Card from '../components/Shared/Card';

const About = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
       <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>About the Tipitaka Project</h1>
       <p style={{ fontSize: '1.2rem', textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem' }}>
         Democratizing access to the Buddha's wisdom through open, collaborative translation.
       </p>

       <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Vision & Mission</h2>
          <Card>
             <p style={{ marginBottom: '1rem' }}>
               Our vision is a world where the words of the Buddha are accessible to everyone in their native language, free of charge.
             </p>
             <p>
               Our mission is to build a Wikipedia-style platform where scholars, practitioners, and volunteers can collaborate to translate, review, and maintain the accuracy of the Pali Canon (Tipitaka). We believe in:
             </p>
             <ul style={{ paddingLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
                <li><strong>No Central Authority:</strong> Accuracy is determined by consensus and peer review, not a single organization.</li>
                <li><strong>Radical Transparency:</strong> Every edit, debate, and change is recorded and visible to all.</li>
                <li><strong>Open Access:</strong> All content is available under Creative Commons licenses.</li>
             </ul>
          </Card>
       </section>
       
       <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Governance</h2>
          <Card>
             <p style={{ marginBottom: '1rem' }}>
                The project is governed by a community of senior editors and moderators, elected by the community contributors. Our policies ensure that translations remain faithful to the original Pali while being readable in modern languages.
             </p>
          </Card>
       </section>

       <section>
          <h2 style={{ marginBottom: '1rem' }}>Contact Us</h2>
          <Card>
             <p>
               For general inquiries, please email us at <a href="mailto:hello@tipitakaproject.org" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>hello@tipitakaproject.org</a>.
             </p>
             <p style={{ marginTop: '1rem' }}>
               Join the discussion on our Forum or contribute on GitHub.
             </p>
          </Card>
       </section>
    </div>
  );
};

export default About;
