'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import styles from './page.module.css'

const products = [
  { img: '/img/img_fertilizante.webp', title: 'Fertilizantes', desc: 'Nutrição completa para suas culturas' },
  { img: '/img/img_produto.webp', title: 'Defensivos', desc: 'Proteção eficaz contra pragas e doenças' },
  { img: '/img/img_sementes-milho.jpg', title: 'Sementes', desc: 'Genética de alta qualidade e produtividade' },
  { img: '/img/img_equipamentos.webp', title: 'Equipamentos', desc: 'Tecnologia avançada para o campo' },
  { img: '/img/img_servico.webp', title: 'Irrigação', desc: 'Sistemas eficientes de irrigação' },
  { img: '/img/img_drone.png', title: 'Drones Agrícolas', desc: 'Pulverização de precisão com drones' },
]

export default function Home() {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(3)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setVisible(1)
      else if (window.innerWidth < 1024) setVisible(2)
      else setVisible(3)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % products.length)
    }, 3500)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [])

  const move = (dir: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setCurrent(prev => (prev + dir + products.length) % products.length)
  }

  const visibleProducts = Array.from({ length: visible }, (_, i) => products[(current + i) % products.length])

  return (
    <main className={styles.main}>
      {/* Hero */}
      <section className={styles.hero}>
        <Image src="/img/img_home.png" alt="Agronegócio" fill className={styles.hero_img} priority />
        <div className={styles.hero_overlay} />
        <div className={styles.hero_content}>
          <h1>Seja um parceiro na maior rede de distribuição de insumos agrícolas do Brasil</h1>
          <Link href="/sobre-nos">
            <button className={styles.hero_btn}>Sobre-Nós</button>
          </Link>
        </div>
      </section>

      {/* Carousel */}
      <section className={styles.carousel_section}>
        <div className={styles.carousel_container}>
          <h2 className={styles.carousel_title}>Mais de 100 Produtos Disponíveis</h2>
          <div className={styles.carousel_wrapper}>
            <button className={`${styles.carousel_btn} ${styles.prev}`} onClick={() => move(-1)} aria-label="Anterior">
              <i className="fas fa-chevron-left" />
            </button>
            <div className={styles.carousel_content}>
              {visibleProducts.map((p, i) => (
                <div key={i} className={styles.product_card}>
                  <div className={styles.product_img_wrapper}>
                    <Image src={p.img} alt={p.title} fill className={styles.product_img} />
                  </div>
                  <div className={styles.product_info}>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className={`${styles.carousel_btn} ${styles.next}`} onClick={() => move(1)} aria-label="Próximo">
              <i className="fas fa-chevron-right" />
            </button>
          </div>
          <div className={styles.dots}>
            {products.map((_, i) => (
              <button key={i} className={`${styles.dot} ${i === current ? styles.dot_active : ''}`} onClick={() => setCurrent(i)} />
            ))}
          </div>
        </div>

        {/* Why section */}
        <div className={styles.why_section}>
          <h2 className={styles.why_title}>Por que você vai amar nossos Produtos Agrícolas</h2>
          <div className={styles.features_grid}>
            <div className={styles.feature_card}>
              <div className={styles.feature_icon}><i className="fas fa-leaf" /></div>
              <h3>Muito Fácil</h3>
              <p>Você pode adquirir seus produtos em minutos</p>
            </div>
            <div className={styles.feature_card}>
              <div className={styles.feature_icon}><i className="fas fa-cog" /></div>
              <h3>Super Personalizável</h3>
              <p>Soluções sob medida para cada tipo de cultura</p>
            </div>
            <div className={styles.feature_card}>
              <div className={styles.feature_icon}><i className="fas fa-thumbs-up" /></div>
              <h3>Aprovado pelos Produtores</h3>
              <p>Milhares de agricultores confiam em nossos produtos</p>
            </div>
          </div>
          <Link href="/contate-nos">
            <button className={styles.cta_btn}>COMECE SUA PARCERIA</button>
          </Link>
        </div>

        {/* Final section */}
        <div className={styles.final_section}>
          <div className={styles.final_content}>
            <div className={styles.final_text}>
              <h2>Organize as vendas de seus produtos</h2>
              <p>Um método mais prático e acessível para sua organização de vendas e clientes</p>
            </div>
            <div className={styles.final_image}>
              <Image src="/img/dashboard-vend2.png" alt="Dashboard" width={600} height={400} className={styles.dashboard_img} />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
