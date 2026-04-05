'use client'
import { useState } from 'react'
import styles from './page.module.css'

export default function ContateNos() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setStatus('success')
    setLoading(false)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <main className={styles.contact_section}>
      <div className={styles.contact_info}>
        <h2 className={styles.contact_title}>Fale Conosco</h2>
        <p className={styles.contact_desc}>
          Estamos aqui para ajudar! Entre em contato conosco para qualquer dúvida, sugestão ou suporte.
        </p>
        <div className={styles.info_items}>
          <div className={styles.info_item}>
            <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
            </svg>
            <div>
              <p className={styles.info_label}>Ligue para nós</p>
              <p className={styles.info_value}>+55 (67) 99999-9999</p>
            </div>
          </div>
          <div className={styles.info_item}>
            <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
            </svg>
            <div>
              <p className={styles.info_label}>Localização</p>
              <p className={styles.info_value}>Rua Santo dos Santos, 999 Campo Grande - MS</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.form_container}>
        <h3 className={styles.form_title}>Contate-nos</h3>
        {status === 'success' && (
          <p className={`${styles.form_status} ${styles.success}`}>Mensagem enviada com sucesso! ✓</p>
        )}
        <form onSubmit={handleSubmit}>
          <div className={styles.form_group}>
            <input type="text" placeholder="Nome" className={styles.form_input} required />
          </div>
          <div className={styles.form_group}>
            <input type="email" placeholder="E-mail" className={styles.form_input} required />
          </div>
          <div className={styles.form_group}>
            <textarea placeholder="Sua Mensagem" rows={6} className={styles.form_textarea} required />
          </div>
          <button type="submit" className={styles.submit_btn} disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar Mensagem'}
          </button>
        </form>
      </div>
    </main>
  )
}
