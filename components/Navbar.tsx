'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const close = () => setMenuOpen(false)

  return (
    <header className={styles.jp_header}>
      <nav className={styles.jp_nav}>
        <div className={styles.jp_logo}>
          <Image src="/img/img_logo.png" alt="Logo" width={80} height={80} className={styles.jp_logo_img} />
          <span className={styles.jp_logo_text}>AGRO PLANTS NOW</span>
        </div>

        <button
          className={`${styles.jp_hamburger} ${menuOpen ? styles.active : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>

        <div className={`${styles.jp_sidebar} ${menuOpen ? styles.sidebarActive : ''}`}>
          <ul className={styles.jp_nav_links}>
            <li><Link className={styles.jp_link_menu} href="/" onClick={close}>Home</Link></li>
            <li><Link className={styles.jp_link_menu} href="/sobre-nos" onClick={close}>Sobre nós</Link></li>
            <li><Link className={styles.jp_link_menu} href="/contate-nos" onClick={close}>Contate-nos</Link></li>
            <li><Link href="/login" onClick={close}><button className={styles.jp_login_btn}>Login</button></Link></li>
          </ul>
        </div>

        {menuOpen && <div className={styles.jp_overlay} onClick={close} />}
      </nav>
    </header>
  )
}
