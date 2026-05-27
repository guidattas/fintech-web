'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { setToken } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.message || 'Falha ao fazer login');
        return;
      }

      const data = await response.json();
      setToken(data.token);
      router.push('/dashboard');
    } catch (err) {
      setError('Erro ao conectar com o servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(to bottom right, #1e293b, #0f172a)',
      padding: '1rem',
    }}>
      <div style={{ width: '100%', maxWidth: '28rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'center' }}>
            <div style={{
              width: '3rem',
              height: '3rem',
              borderRadius: '0.5rem',
              background: '#2563eb',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.125rem',
              fontWeight: 'bold',
              margin: '0 auto',
            }}>
              F
            </div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
              Fintech
            </h1>
            <p style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
              Área do Representante
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#e2e8f0', marginBottom: '0.5rem' }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '0.5rem 1rem',
                  border: '1px solid #4b5563',
                  borderRadius: '0.375rem',
                  background: '#1e293b',
                  color: 'white',
                  fontSize: '1rem',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#e2e8f0', marginBottom: '0.5rem' }}>
                Senha
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '0.5rem 1rem',
                  border: '1px solid #4b5563',
                  borderRadius: '0.375rem',
                  background: '#1e293b',
                  color: 'white',
                  fontSize: '1rem',
                }}
              />
            </div>

            {error && (
              <div style={{
                borderRadius: '0.375rem',
                background: 'rgba(239, 68, 68, 0.1)',
                padding: '0.75rem',
                fontSize: '0.875rem',
                color: '#ef4444',
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.5rem 1rem',
                background: '#2563eb',
                color: 'white',
                borderRadius: '0.375rem',
                border: 'none',
                fontSize: '1rem',
                fontWeight: '500',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.5 : 1,
              }}>
              {loading ? 'Conectando...' : 'Entrar'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '0.875rem', color: '#9ca3af' }}>
            Acesse com o email e senha do seu representante
          </p>
        </div>
      </div>
    </div>
  );
}
