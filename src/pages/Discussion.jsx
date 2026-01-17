import React from 'react';
import Card from '../components/Shared/Card';
import Button from '../components/Shared/Button';
import { MessageSquare, ThumbsUp } from 'lucide-react';

const Discussion = () => {
  const topics = [
    { title: "Terminology: 'Dukkha' translation", responses: 14, author: "RahulG", time: "2h ago" },
    { title: "Review request for MN 10", responses: 5, author: "Sujato", time: "5h ago" },
    { title: "New hindi glossary proposal", responses: 23, author: "AmitS", time: "1d ago" }
  ];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
         <h1>Discussion Forum</h1>
         <Button>New Topic</Button>
       </div>

       <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {topics.map((topic, i) => (
             <Card key={i} style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                   <h3 style={{ marginBottom: '0.5rem' }}>{topic.title}</h3>
                   <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', display: 'flex', gap: '1rem' }}>
                      <span>Posted by {topic.author}</span>
                      <span>•</span>
                      <span>{topic.time}</span>
                   </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                      <MessageSquare size={18} /> {topic.responses}
                   </div>
                   <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>replies</div>
                </div>
             </Card>
          ))}
       </div>
    </div>
  );
};

export default Discussion;
