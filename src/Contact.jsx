import React, { useState } from 'react';
import './App.css';

export default function Contact() {
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email')
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      
      const json = await res.json();
      if (res.ok && json.status === 'success') {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="center" style={{ flexDirection: 'column' }}>
      <h1>Contact Us</h1>
      {status === 'success' ? (
        <div style={{ padding: '1rem', background: '#d4edda', color: '#155724', borderRadius: '4px', margin: '1rem 0' }}>
          Thank you for reaching out! We've received your submission.
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '300px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
            <label htmlFor="name" style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required 
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', color: '#000' }}
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
            <label htmlFor="email" style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', color: '#000' }}
            />
          </div>

          <button 
            type="submit" 
            className="counter"
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      )}
    </section>
  );
}
