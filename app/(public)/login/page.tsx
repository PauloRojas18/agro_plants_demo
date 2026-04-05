'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function Login() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const fd = new FormData(e.currentTarget)
    const email = fd.get('email') as string
    const senha = fd.get('senha') as string

    await new Promise(r => setTimeout(r, 1000))

    // Demo credentials
    if (email === 'admin@demo.com' && senha === '123456') {
      router.push('/dashboard/admin')
    } else if (email === 'vendedor@demo.com' && senha === '123456') {
      router.push('/dashboard/vendedor')
    } else {
      setError('Credenciais inválidas. Use admin@demo.com ou vendedor@demo.com com senha 123456')
    }
    setLoading(false)
  }

  return (
    <section className={styles.login_section}>
      <div className={styles.total}>
        <div className={styles.left_side}>
          <h2>Agricultura de</h2>
          <h2>qualidade é aqui</h2>
          <div className={styles.demo_hint}>
            <p>🔐 <strong>Credenciais Demo:</strong></p>
            <p>admin@demo.com / 123456</p>
            <p>vendedor@demo.com / 123456</p>
          </div>
        </div>
        <div className={styles.login_box}>
          <h3>Iniciar a sessão</h3>
          {error && <div className={styles.error_msg}>{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className={styles.inputs}>
              <input type="email" name="email" className={styles.input_field} placeholder="E-mail" required />
              <input type="password" name="senha" className={styles.input_field} placeholder="Senha" required />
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
