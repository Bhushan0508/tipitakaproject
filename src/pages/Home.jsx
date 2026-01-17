import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Globe, CheckCircle } from 'lucide-react';
import Button from '../components/Shared/Button';
import Card from '../components/Shared/Card';

const Home = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: '2rem 0' }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>
          The Tipitaka, Translated by the World — Together.
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', maxWidth: '800px', margin: '0 auto 2rem' }}>
          A collaborative, Wikipedia-style platform to translate the Pali Canon into modern languages. 
          Open contributions, rigorous peer review, and transparent history.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
           <Link to="/workspace">
            <Button size="lg">Start Translating</Button>
           </Link>
           <Link to="/library">
            <Button variant="outline" size="lg">Read the Canon</Button>
           </Link>
        </div>
      </section>

      {/* How It Works (Wikipedia Model) */}
      <section>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem' }}>How It Works</h2>
          <p style={{ color: 'var(--color-text-muted)' }}>Community-driven accuracy and transparency.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {[
            { icon: <Globe size={32} />, title: "Open Contribution", desc: "Anyone can suggest a translation. No single authority controls the text." },
            { icon: <Users size={32} />, title: "Peer Review", desc: "Community members audit edits. Changes require approval to be finalized." },
            { icon: <CheckCircle size={32} />, title: "Consensus Driven", desc: "Debate checks and balances ensure fidelity to the original Pali meaning." },
            { icon: <BookOpen size={32} />, title: "Transparent History", desc: "Every edit is versioned. Roll back changes and view diffs instantly." }
          ].map((item, i) => (
            <Card key={i} style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ color: 'var(--color-accent)', marginBottom: '1rem' }}>{item.icon}</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Pitakas Overview */}
      <section style={{ backgroundColor: '#fff', padding: '3rem', borderRadius: '1rem', border: '1px solid var(--color-border)' }}>
         <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem' }}>The Three Baskets (Tipiṭaka)</h2>
          <p>The standard collection of scriptures in the Theravada Buddhist tradition.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
           <Card style={{ borderLeft: '4px solid var(--color-primary)' }}>
              <h3>Vinaya Pitaka</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                The Basket of Discipline. It contains the rules of conduct and discipline for the monastic life of monks and nuns.
              </p>
              <Link to="/library/vinaya">
                <Button variant="outline" size="sm">Explore Vinaya</Button>
              </Link>
           </Card>
           
           <Card style={{ borderLeft: '4px solid var(--color-accent)' }}>
              <h3>Sutta Pitaka</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                The Basket of Discourses. It contains the main teachings of the Buddha (Dhamma) delivered to various audiences.
              </p>
              <Link to="/library/sutta">
                 <Button variant="outline" size="sm">Explore Suttas</Button>
              </Link>
           </Card>

           <Card style={{ borderLeft: '4px solid var(--color-primary)' }}>
              <h3>Abhidhamma Pitaka</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                The Basket of Higher Doctrine. It contains a detailed scholastic and scientific analysis of mental and physical processes.
              </p>
              <Link to="/library/abhidhamma">
                 <Button variant="outline" size="sm">Explore Abhidhamma</Button>
              </Link>
           </Card>
        </div>
      </section>

      {/* Languages & CTA */}
      <section style={{ textAlign: 'center' }}>
         <h2 style={{ marginBottom: '1rem' }}>Help Translate into Your Language</h2>
         <p style={{ maxWidth: '600px', margin: '0 auto 2rem', color: 'var(--color-text-muted)' }}>
           Active efforts are underway for Hindi, Urdu, Marathi, Gujarati, Spanish, and French. Join the project to preserve these teachings for future generations.
         </p>
         <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
             {['Hindi', 'Urdu', 'Marathi', 'Gujarati', 'English', 'Spanish'].map(lang => (
                 <span key={lang} style={{ 
                     padding: '0.5rem 1rem', 
                     backgroundColor: 'var(--color-bg-paper)', 
                     border: '1px solid var(--color-border)',
                     borderRadius: '2rem',
                     fontSize: '0.9rem'
                 }}>
                     {lang}
                 </span>
             ))}
         </div>
         <div style={{ marginTop: '3rem' }}>
             <Link to="/signup">
                <Button size="lg" variant="secondary">Join the Community</Button>
             </Link>
         </div>
      </section>
    </div>
  );
};

export default Home;
