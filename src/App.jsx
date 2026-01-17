import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Library from './pages/Library';
import Workspace from './pages/Workspace';
import Review from './pages/Review';
import Profile from './pages/Profile';
import Discussion from './pages/Discussion';
import About from './pages/About';

// Placeholder components for routes we haven't built yet
const Placeholder = ({ title }) => (
  <div style={{ textAlign: 'center', padding: '4rem' }}>
    <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{title}</h1>
    <p>This section is under construction.</p>
  </div>
);

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Library Routes */}
        <Route path="/library" element={<Library />} />
        <Route path="/library/:pitakaId" element={<Library />} />
        <Route path="/library/:pitakaId/:nikayaId" element={<Library />} />
        <Route path="/library/:pitakaId/:nikayaId/:suttaId" element={<Library />} />

        <Route path="/workspace" element={<Workspace />} />
        <Route path="/review" element={<Review />} />
        <Route path="/discuss" element={<Discussion />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<About />} />
        <Route path="/governance" element={<About />} />
        <Route path="*" element={<Placeholder title="404 - Page Not Found" />} />
      </Routes>
    </Layout>
  );
}

export default App;
