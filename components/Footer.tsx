import Link from 'next/link'
import Image from 'next/image'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer_container}>
        <div className={styles.footer_content}>
          {/* Company Info */}
          <div className={styles.footer_section}>
            <div className={styles.footer_logo}>
              <Image src="/img/img_logo.png" alt="Logo" width={80} height={80} className={styles.logo_img} />
              <h3>AGRO PLANTS NOW</h3>
            </div>
            <p className={styles.company_description}>
              A maior distribuidora de insumos e serviços do agronegócio.
              Conectando produtores rurais com as melhores soluções para o campo.
            </p>
            <div className={styles.social_links}>
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
              <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
              <a href="#" aria-label="WhatsApp"><i className="fab fa-whatsapp" /></a>
              <Link href="/colaboradores" aria-label="Colaboradores"><i className="fa-solid fa-code" /></Link>
            </div>
          </div>

          {/* Navigation */}
          <div className={styles.footer_section}>
            <h4>Navegação</h4>
            <ul className={styles.footer_links}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/sobre-nos">Sobre Nós</Link></li>
              <li><Link href="/contate-nos">Contate-nos</Link></li>
              <li><Link href="/colaboradores">Colaboradores</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.footer_section}>
            <h4>Contato</h4>
            <div className={styles.contact_item}>
              <i className="fas fa-map-marker-alt" />
              <span>Campo Grande - MS</span>
            </div>
            <div className={styles.contact_item}>
              <i className="fas fa-phone" />
              <span>(11) 9999-9999</span>
            </div>
            <div className={styles.contact_item}>
              <i className="fas fa-envelope" />
              <span>contato@agroplantsnow.com</span>
            </div>
          </div>
        </div>

        <div className={styles.footer_bottom}>
          <p>&copy; 2024 Agro Plants Now. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
