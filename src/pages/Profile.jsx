import React from 'react';
import { User, Award, Edit3, MessageCircle } from 'lucide-react';
import Card from '../components/Shared/Card';
import Button from '../components/Shared/Button';

const Profile = () => {
  const user = {
    name: "Dhamma Seeker",
    role: "Senior Translator",
    joined: "January 2024",
    contributions: 142,
    reviews: 89,
    badges: ["Pali Expert", "500 Edits", "Mentor"]
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
       {/* Profile Header */}
       <Card style={{ padding: '2rem', display: 'flex', gap: '2rem', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ padding: '2rem', backgroundColor: '#e2e8f0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <User size={64} color="var(--color-primary)" />
          </div>
          <div style={{ flex: 1 }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h1 style={{ marginBottom: '0.25rem' }}>{user.name}</h1>
                  <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>{user.role}</span>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Member since {user.joined}</p>
                </div>
                <Button variant="outline" size="sm">Edit Profile</Button>
             </div>
          </div>
       </Card>

       {/* Stats Grid */}
       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          <Card style={{ padding: '1.5rem', textAlign: 'center' }}>
             <Edit3 style={{ marginBottom: '0.5rem', color: 'var(--color-primary)' }} />
             <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{user.contributions}</div>
             <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Contributions</div>
          </Card>
          <Card style={{ padding: '1.5rem', textAlign: 'center' }}>
             <Award style={{ marginBottom: '0.5rem', color: 'var(--color-accent)' }} />
             <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{user.badges.length}</div>
             <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Badges Earned</div>
          </Card>
          <Card style={{ padding: '1.5rem', textAlign: 'center' }}>
             <MessageCircle style={{ marginBottom: '0.5rem', color: 'var(--color-primary)' }} />
             <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{user.reviews}</div>
             <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Reviews Completed</div>
          </Card>
       </div>

       {/* Badges Section */}
       <h2 style={{ marginBottom: '1rem' }}>Badges & Roles</h2>
       <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          {user.badges.map(badge => (
             <span key={badge} style={{ 
               padding: '0.5rem 1rem', 
               backgroundColor: '#fffbeb', 
               color: '#b45309', 
               border: '1px solid #fcd34d',
               borderRadius: '2rem',
               fontWeight: 500,
               display: 'flex',
               alignItems: 'center',
               gap: '0.5rem'
             }}>
               <Award size={16} /> {badge}
             </span>
          ))}
       </div>

       {/* Activity Stream Placeholder */}
       <h2 style={{ marginBottom: '1rem' }}>Recent Activity</h2>
       <Card style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
          <p>No recent activity to show.</p>
       </Card>
    </div>
  );
};

export default Profile;
