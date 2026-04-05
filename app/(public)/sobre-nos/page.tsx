import Image from 'next/image'
import styles from './page.module.css'

export const metadata = { title: 'Sobre Nós | Agro Plants NOW' }

export default function SobreNos() {
  return (
    <main className={styles.main}>
      <div className={styles.area}>
        <Image src="/img/img_quem-somos.png" alt="Quem somos" width={500} height={400} className={styles.img_mobile} />

        <div className={`${styles.text} ${styles.text1}`}>
          <h1>Quem somos?</h1>
          <p>
            Bem-vindo à Agro Plants NOW. Somos líderes em agricultura de precisão e insumos biológicos,
            dedicados a revolucionar o setor agrícola com soluções inovadoras e sustentáveis.
            Nossa missão é aumentar a produtividade dos nossos clientes com produtos e serviços
            de alta qualidade e eficiência.
          </p>
        </div>

        <Image src="/img/img_quem-somos.png" alt="Quem somos" width={500} height={400} className={styles.img2} />
        <Image src="/img/img_o-que-fazemos.png" alt="O que fazemos" width={500} height={400} className={styles.img1} />

        <div className={`${styles.text} ${styles.text2}`}>
          <h1>O que fazemos?</h1>
          <p>
            Na Agro Plants NOW, nós revolucionamos o setor agrícola com soluções inovadoras e sustentáveis.
            Atuamos na agricultura de precisão e fornecemos insumos biológicos, sempre com o objetivo de
            aumentar a produtividade dos nossos clientes. Comprometidos com a preservação ambiental,
            integramos práticas ecológicas em todas as nossas operações, equilibrando tecnologia e
            sustentabilidade. Nossos produtos e serviços são projetados para garantir a máxima
            eficiência e qualidade na sua produção agrícola.
          </p>
        </div>
      </div>
    </main>
  )
}
