'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function Login() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    await new Promise(r => setTimeout(r, 1000))

    // usando os states (e não FormData)
    if (email === 'admin@demo.com' && password === '123456') {
      router.push('/dashboard/admin')
    } else if (email === 'vendedor@demo.com' && password === '123456') {
      router.push('/dashboard/vendedor')
    } else {
      setError('Credenciais inválidas. Use admin@demo.com ou vendedor@demo.com com senha 123456')
    }

    setLoading(false)
  }

  function fillLogin(tipo: 'admin' | 'vendedor') {
    if (tipo === 'admin') {
      setEmail('admin@demo.com')
      setPassword('123456')
    } 
    if (tipo === 'vendedor') {
      setEmail('vendedor@demo.com')
      setPassword('123456')
    }
  }

  return (
    <section className={styles.login_section}>
      <div className={styles.total}>
        <div className={styles.left_side}>
          <h2>Agricultura de</h2>
          <h2>qualidade é aqui</h2>
          <div className={styles.demo_hint}>
            <p>🔐 <strong>Credenciais Demo:</strong></p>
            <button
              type="button"
              onClick={() => fillLogin('admin')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                width: '100%',
                background: 'rgba(69,115,75,0.08)', // verde claro
                border: '1px dashed rgba(69,115,75,0.35)',
                borderRadius: 12,
                padding: '12px 14px',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
                marginBottom: 20,
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: 'rgba(69,115,75,0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#45734b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>

              <div style={{flex:1,minWidth:0}}>
                <p style={{fontSize:12,fontWeight:600,color:'#45734b',margin:0,marginBottom:3}}>
                  Entrar como administrador
                </p>

                <p style={{fontSize:11,color:'#6b6b80',margin:0,lineHeight:1.4}}>
                  <span style={{color:'#8a8aa3'}}>admin@demo.com</span>
                  {' · '}
                  <span style={{color:'#8a8aa3'}}>123456</span>
                </p>
              </div>

              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#45734b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>

            <button
              type="button"
              onClick={() => fillLogin('vendedor')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                width: '100%',
                background: 'rgba(69,115,75,0.08)', // verde claro
                border: '1px dashed rgba(69,115,75,0.35)',
                borderRadius: 12,
                padding: '12px 14px',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: 'rgba(69,115,75,0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#45734b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>

              <div style={{flex:1,minWidth:0}}>
                <p style={{fontSize:12,fontWeight:600,color:'#45734b',margin:0,marginBottom:3}}>
                  Entrar como vendedor
                </p>

                <p style={{fontSize:11,color:'#6b6b80',margin:0,lineHeight:1.4}}>
                  <span style={{color:'#8a8aa3'}}>vendedor@demo.com</span>
                  {' · '}
                  <span style={{color:'#8a8aa3'}}>123456</span>
                </p>
              </div>

              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#45734b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
        </div>
        <div className={styles.login_box} style={{pointerEvents: loading ? 'none' : 'auto', opacity: loading ? 0.6 : 1}}>
          <h3>Iniciar a sessão</h3>
          {error && <div className={styles.error_msg}>{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className={styles.inputs}>
              <input
                type="email"
                name="email"
                className={styles.input_field}
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                name="senha"
                className={styles.input_field}
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className={styles.links_area}>
              <span className={styles.forgot}>Esqueceu sua senha?</span>
            </div>
            
            <button type="submit" className={styles.login_btn} disabled={loading}>
              {loading ? 'Entrando...' : 'Iniciar Sessão'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
