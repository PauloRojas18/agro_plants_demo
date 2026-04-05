'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from '../dashboard.module.css'

const minhasVendas = [
  { id: '#V001', cliente: 'Fazenda São João', produto: 'Fertilizante NPK', valor: 'R$ 4.500,00', status: 'Concluída', comissao: 'R$ 225,00', data: '01/07/2025' },
  { id: '#V002', cliente: 'Rancho Verde', produto: 'Sementes Milho GX-7', valor: 'R$ 8.900,00', status: 'Concluída', comissao: 'R$ 445,00', data: '03/07/2025' },
  { id: '#V003', cliente: 'Sítio Bela Vista', produto: 'Sistema de Irrigação', valor: 'R$ 12.000,00', status: 'Pendente', comissao: 'R$ 600,00', data: '05/07/2025' },
  { id: '#V004', cliente: 'Campo Fértil S/A', produto: 'Adubo Orgânico Premium', valor: 'R$ 1.950,00', status: 'Em Análise', comissao: 'R$ 97,50', data: '06/07/2025' },
]

const clientes = [
  { nome: 'Fazenda São João', cidade: 'Campo Grande - MS', contato: '(67) 99111-2233', ultima: '01/07/2025' },
  { nome: 'Rancho Verde', cidade: 'Três Lagoas - MS', contato: '(67) 99333-4455', ultima: '03/07/2025' },
  { nome: 'Sítio Bela Vista', cidade: 'Ponta Porã - MS', contato: '(67) 99555-6677', ultima: '05/07/2025' },
  { nome: 'Campo Fértil S/A', cidade: 'Corumbá - MS', contato: '(67) 99444-5566', ultima: '06/07/2025' },
]

export default function VendedorDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const menu = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-chart-line' },
    { id: 'vendas', label: 'Minhas Vendas', icon: 'fas fa-shopping-cart' },
    { id: 'clientes', label: 'Clientes', icon: 'fas fa-address-book' },
    { id: 'catalogo', label: 'Catálogo', icon: 'fas fa-box' },
    { id: 'cupons', label: 'Cupons', icon: 'fas fa-tag' },
  ]

  const produtos = [
    { nome: 'Fertilizante NPK 20-05-20', preco: 'R$ 89,00', img: '/img/img_fertilizante.webp' },
    { nome: 'Defensivo Herbicida Plus', preco: 'R$ 145,00', img: '/img/img_produto.webp' },
    { nome: 'Sementes Milho GX-7', preco: 'R$ 320,00', img: '/img/img_sementes-milho.jpg' },
    { nome: 'Adubo Orgânico Premium', preco: 'R$ 65,00', img: '/img/img_produto.webp' },
  ]

  return (
    <div className={styles.layout}>
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebar_open : ''}`}>
        <div className={styles.sidebar_logo}>
          <Image src="/img/img_logo.png" alt="Logo" width={50} height={50} />
          <span>AGRO PLANTS</span>
        </div>
        <nav className={styles.sidebar_nav}>
          {menu.map(m => (
            <button
              key={m.id}
              className={`${styles.nav_item} ${activeTab === m.id ? styles.nav_active : ''}`}
              onClick={() => { setActiveTab(m.id); setSidebarOpen(false) }}
            >
              <i className={m.icon} /><span>{m.label}</span>
            </button>
          ))}
        </nav>
        <div className={styles.sidebar_footer}>
          <Link href="/" className={styles.logout_btn}><i className="fas fa-sign-out-alt" /> Sair</Link>
        </div>
      </aside>

      {sidebarOpen && <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />}

      <div className={styles.main}>
        <header className={styles.topbar}>
          <button className={styles.hamburger} onClick={() => setSidebarOpen(!sidebarOpen)}>
            <i className="fas fa-bars" />
          </button>
          <h1 className={styles.topbar_title}>{menu.find(m => m.id === activeTab)?.label}</h1>
          <div className={styles.topbar_right}>
            <span className={styles.badge_demo}>DEMO</span>
            <div className={styles.user_avatar}>
              <i className="fas fa-user" /><span>Vendedor</span>
            </div>
          </div>
        </header>

        <main className={styles.content}>
          {activeTab === 'dashboard' && (
            <div>
              <div className={styles.stats_grid}>
                <div className={styles.stat_card} style={{ borderLeft: '4px solid #45734b' }}>
                  <div className={styles.stat_icon} style={{ background: '#e8f5e9' }}><i className="fas fa-dollar-sign" style={{ color: '#45734b' }} /></div>
                  <div><p className={styles.stat_label}>Total em Vendas</p><h2 className={styles.stat_value}>R$ 27.350</h2><small className={styles.stat_change}>↑ Mês atual</small></div>
                </div>
                <div className={styles.stat_card} style={{ borderLeft: '4px solid #9c27b0' }}>
                  <div className={styles.stat_icon} style={{ background: '#f3e5f5' }}><i className="fas fa-hand-holding-usd" style={{ color: '#9c27b0' }} /></div>
                  <div><p className={styles.stat_label}>Comissão Total</p><h2 className={styles.stat_value}>R$ 1.367,50</h2><small className={styles.stat_change}>5% sobre vendas</small></div>
                </div>
                <div className={styles.stat_card} style={{ borderLeft: '4px solid #2196f3' }}>
                  <div className={styles.stat_icon} style={{ background: '#e3f2fd' }}><i className="fas fa-shopping-bag" style={{ color: '#2196f3' }} /></div>
                  <div><p className={styles.stat_label}>Qtd. Vendas</p><h2 className={styles.stat_value}>4</h2><small className={styles.stat_change}>este mês</small></div>
                </div>
                <div className={styles.stat_card} style={{ borderLeft: '4px solid #ff9800' }}>
                  <div className={styles.stat_icon} style={{ background: '#fff3e0' }}><i className="fas fa-users" style={{ color: '#ff9800' }} /></div>
                  <div><p className={styles.stat_label}>Clientes</p><h2 className={styles.stat_value}>4</h2><small className={styles.stat_change}>ativos</small></div>
                </div>
              </div>
              <div className={styles.recent_section}>
                <h3>Últimas Vendas</h3>
                <div className={styles.table_wrapper}>
                  <table className={styles.table}>
                    <thead><tr><th>ID</th><th>Cliente</th><th>Produto</th><th>Valor</th><th>Comissão</th><th>Status</th></tr></thead>
                    <tbody>
                      {minhasVendas.slice(0, 3).map(v => (
                        <tr key={v.id}>
                          <td>{v.id}</td><td>{v.cliente}</td><td>{v.produto}</td><td>{v.valor}</td><td>{v.comissao}</td>
                          <td><span className={`${styles.badge} ${v.status === 'Concluída' ? styles.badge_green : v.status === 'Pendente' ? styles.badge_yellow : styles.badge_blue}`}>{v.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vendas' && (
            <div>
              <div className={styles.section_header}>
                <h3>Minhas Vendas</h3>
                <button className={styles.add_btn}><i className="fas fa-plus" /> Nova Venda</button>
              </div>
              <div className={styles.table_wrapper}>
                <table className={styles.table}>
                  <thead><tr><th>ID</th><th>Cliente</th><th>Produto</th><th>Valor</th><th>Comissão</th><th>Status</th><th>Data</th></tr></thead>
                  <tbody>
                    {minhasVendas.map(v => (
                      <tr key={v.id}>
                        <td>{v.id}</td><td>{v.cliente}</td><td>{v.produto}</td><td>{v.valor}</td><td>{v.comissao}</td>
                        <td><span className={`${styles.badge} ${v.status === 'Concluída' ? styles.badge_green : v.status === 'Pendente' ? styles.badge_yellow : styles.badge_blue}`}>{v.status}</span></td>
                        <td>{v.data}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'clientes' && (
            <div>
              <div className={styles.section_header}>
                <h3>Meus Clientes</h3>
                <button className={styles.add_btn}><i className="fas fa-plus" /> Novo Cliente</button>
              </div>
              <div className={styles.table_wrapper}>
                <table className={styles.table}>
                  <thead><tr><th>Nome</th><th>Cidade</th><th>Contato</th><th>Última Venda</th><th>Ações</th></tr></thead>
                  <tbody>
                    {clientes.map((c, i) => (
                      <tr key={i}>
                        <td>{c.nome}</td><td>{c.cidade}</td><td>{c.contato}</td><td>{c.ultima}</td>
                        <td><button className={styles.icon_btn}><i className="fas fa-eye" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'catalogo' && (
            <div>
              <div className={styles.section_header}><h3>Catálogo de Produtos</h3></div>
              <div className={styles.catalog_grid}>
                {produtos.map((p, i) => (
                  <div key={i} className={styles.catalog_card}>
                    <div className={styles.catalog_img}>
                      <Image src={p.img} alt={p.nome} fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className={styles.catalog_info}>
                      <h4>{p.nome}</h4>
                      <p className={styles.catalog_price}>{p.preco}</p>
                      <button className={styles.add_btn} style={{ width: '100%', justifyContent: 'center' }}>
                        <i className="fas fa-cart-plus" /> Adicionar à Venda
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'cupons' && (
            <div>
              <div className={styles.section_header}>
                <h3>Cupons de Desconto</h3>
                <button className={styles.add_btn}><i className="fas fa-plus" /> Novo Cupom</button>
              </div>
              <div className={styles.table_wrapper}>
                <table className={styles.table}>
                  <thead><tr><th>Código</th><th>Desconto</th><th>Uso</th><th>Validade</th><th>Status</th></tr></thead>
                  <tbody>
                    {[
                      { code: 'AGRO10', desc: '10%', uso: '5/10', valid: '31/12/2025', status: 'Ativo' },
                      { code: 'FERT20', desc: '20%', uso: '3/5', valid: '30/09/2025', status: 'Ativo' },
                      { code: 'CAMPO5', desc: '5%', uso: '10/10', valid: '01/07/2025', status: 'Expirado' },
                    ].map((c, i) => (
                      <tr key={i}>
                        <td><code style={{ background: '#f0fdf4', padding: '2px 8px', borderRadius: 4, color: '#45734b', fontWeight: 700 }}>{c.code}</code></td>
                        <td>{c.desc}</td><td>{c.uso}</td><td>{c.valid}</td>
                        <td><span className={`${styles.badge} ${c.status === 'Ativo' ? styles.badge_green : styles.badge_gray}`}>{c.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
