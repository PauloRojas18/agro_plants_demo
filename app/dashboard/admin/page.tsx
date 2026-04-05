'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from '../dashboard.module.css'

const vendas = [
  { id: '#001', cliente: 'Fazenda São João', produto: 'Fertilizante NPK 20-05-20', valor: 'R$ 4.500,00', status: 'Concluída', data: '01/07/2025' },
  { id: '#002', cliente: 'Agro Cerrado Ltda', produto: 'Defensivo Herbicida Plus', valor: 'R$ 2.300,00', status: 'Pendente', data: '02/07/2025' },
  { id: '#003', cliente: 'Rancho Verde', produto: 'Sementes Milho GX-7', valor: 'R$ 8.900,00', status: 'Concluída', data: '03/07/2025' },
  { id: '#004', cliente: 'Campo Fértil S/A', produto: 'Drone Pulverizador DJI', valor: 'R$ 32.000,00', status: 'Em Análise', data: '04/07/2025' },
  { id: '#005', cliente: 'Sítio Bela Vista', produto: 'Sistema de Irrigação Pro', valor: 'R$ 12.000,00', status: 'Concluída', data: '05/07/2025' },
]

const vendedores = [
  { nome: 'Carlos Mendes', email: 'carlos@agro.com', vendas: 48, total: 'R$ 124.500,00', status: 'Ativo' },
  { nome: 'Ana Lima', email: 'ana@agro.com', vendas: 36, total: 'R$ 98.200,00', status: 'Ativo' },
  { nome: 'Pedro Souza', email: 'pedro@agro.com', vendas: 22, total: 'R$ 67.100,00', status: 'Ativo' },
  { nome: 'Mariana Costa', email: 'mari@agro.com', vendas: 15, total: 'R$ 42.300,00', status: 'Inativo' },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const menu = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-chart-line' },
    { id: 'vendas', label: 'Vendas', icon: 'fas fa-shopping-cart' },
    { id: 'vendedores', label: 'Vendedores', icon: 'fas fa-users' },
    { id: 'catalogo', label: 'Catálogo', icon: 'fas fa-box' },
    { id: 'relatorio', label: 'Relatório', icon: 'fas fa-file-alt' },
    { id: 'clientes', label: 'Clientes', icon: 'fas fa-address-book' },
  ]

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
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
              <i className={m.icon} />
              <span>{m.label}</span>
            </button>
          ))}
        </nav>
        <div className={styles.sidebar_footer}>
          <Link href="/" className={styles.logout_btn}>
            <i className="fas fa-sign-out-alt" /> Sair
          </Link>
        </div>
      </aside>

      {sidebarOpen && <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className={styles.main}>
        <header className={styles.topbar}>
          <button className={styles.hamburger} onClick={() => setSidebarOpen(!sidebarOpen)}>
            <i className="fas fa-bars" />
          </button>
          <h1 className={styles.topbar_title}>
            {menu.find(m => m.id === activeTab)?.label}
          </h1>
          <div className={styles.topbar_right}>
            <span className={styles.badge_demo}>DEMO</span>
            <div className={styles.user_avatar}>
              <i className="fas fa-user-tie" />
              <span>Admin</span>
            </div>
          </div>
        </header>

        <main className={styles.content}>
          {activeTab === 'dashboard' && (
            <div>
              <div className={styles.stats_grid}>
                <div className={styles.stat_card} style={{ borderLeft: '4px solid #45734b' }}>
                  <div className={styles.stat_icon} style={{ background: '#e8f5e9' }}><i className="fas fa-dollar-sign" style={{ color: '#45734b' }} /></div>
                  <div><p className={styles.stat_label}>Faturamento Mensal</p><h2 className={styles.stat_value}>R$ 284.600</h2><small className={styles.stat_change}>↑ +12% vs mês anterior</small></div>
                </div>
                <div className={styles.stat_card} style={{ borderLeft: '4px solid #2196f3' }}>
                  <div className={styles.stat_icon} style={{ background: '#e3f2fd' }}><i className="fas fa-shopping-bag" style={{ color: '#2196f3' }} /></div>
                  <div><p className={styles.stat_label}>Total de Vendas</p><h2 className={styles.stat_value}>121</h2><small className={styles.stat_change}>↑ +8 este mês</small></div>
                </div>
                <div className={styles.stat_card} style={{ borderLeft: '4px solid #ff9800' }}>
                  <div className={styles.stat_icon} style={{ background: '#fff3e0' }}><i className="fas fa-users" style={{ color: '#ff9800' }} /></div>
                  <div><p className={styles.stat_label}>Vendedores Ativos</p><h2 className={styles.stat_value}>3</h2><small className={styles.stat_change}>de 4 cadastrados</small></div>
                </div>
                <div className={styles.stat_card} style={{ borderLeft: '4px solid #e91e63' }}>
                  <div className={styles.stat_icon} style={{ background: '#fce4ec' }}><i className="fas fa-address-book" style={{ color: '#e91e63' }} /></div>
                  <div><p className={styles.stat_label}>Clientes</p><h2 className={styles.stat_value}>48</h2><small className={styles.stat_change}>↑ +5 este mês</small></div>
                </div>
              </div>

              <div className={styles.recent_section}>
                <h3>Vendas Recentes</h3>
                <div className={styles.table_wrapper}>
                  <table className={styles.table}>
                    <thead><tr><th>ID</th><th>Cliente</th><th>Produto</th><th>Valor</th><th>Status</th><th>Data</th></tr></thead>
                    <tbody>
                      {vendas.slice(0, 3).map(v => (
                        <tr key={v.id}>
                          <td>{v.id}</td><td>{v.cliente}</td><td>{v.produto}</td><td>{v.valor}</td>
                          <td><span className={`${styles.badge} ${v.status === 'Concluída' ? styles.badge_green : v.status === 'Pendente' ? styles.badge_yellow : styles.badge_blue}`}>{v.status}</span></td>
                          <td>{v.data}</td>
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
                <h3>Todas as Vendas</h3>
                <button className={styles.add_btn}><i className="fas fa-plus" /> Nova Venda</button>
              </div>
              <div className={styles.table_wrapper}>
                <table className={styles.table}>
                  <thead><tr><th>ID</th><th>Cliente</th><th>Produto</th><th>Valor</th><th>Status</th><th>Data</th><th>Ações</th></tr></thead>
                  <tbody>
                    {vendas.map(v => (
                      <tr key={v.id}>
                        <td>{v.id}</td><td>{v.cliente}</td><td>{v.produto}</td><td>{v.valor}</td>
                        <td><span className={`${styles.badge} ${v.status === 'Concluída' ? styles.badge_green : v.status === 'Pendente' ? styles.badge_yellow : styles.badge_blue}`}>{v.status}</span></td>
                        <td>{v.data}</td>
                        <td><button className={styles.icon_btn}><i className="fas fa-eye" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'vendedores' && (
            <div>
              <div className={styles.section_header}>
                <h3>Vendedores</h3>
                <button className={styles.add_btn}><i className="fas fa-plus" /> Novo Vendedor</button>
              </div>
              <div className={styles.table_wrapper}>
                <table className={styles.table}>
                  <thead><tr><th>Nome</th><th>E-mail</th><th>Vendas</th><th>Total</th><th>Status</th><th>Ações</th></tr></thead>
                  <tbody>
                    {vendedores.map((v, i) => (
                      <tr key={i}>
                        <td>{v.nome}</td><td>{v.email}</td><td>{v.vendas}</td><td>{v.total}</td>
                        <td><span className={`${styles.badge} ${v.status === 'Ativo' ? styles.badge_green : styles.badge_gray}`}>{v.status}</span></td>
                        <td>
                          <button className={styles.icon_btn}><i className="fas fa-edit" /></button>
                          <button className={styles.icon_btn} style={{ color: '#e53e3e' }}><i className="fas fa-trash" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'catalogo' && <CatalogTab />}
          {activeTab === 'relatorio' && <RelatorioTab />}
          {activeTab === 'clientes' && <ClientesTab />}
        </main>
      </div>
    </div>
  )
}

function CatalogTab() {
  const produtos = [
    { nome: 'Fertilizante NPK 20-05-20', categoria: 'Fertilizantes', preco: 'R$ 89,00', estoque: 450, img: '/img/img_fertilizante.webp' },
    { nome: 'Defensivo Herbicida Plus', categoria: 'Defensivos', preco: 'R$ 145,00', estoque: 200, img: '/img/img_produto.webp' },
    { nome: 'Sementes Milho GX-7', categoria: 'Sementes', preco: 'R$ 320,00', estoque: 80, img: '/img/img_sementes-milho.jpg' },
    { nome: 'Drone Pulverizador DJI', categoria: 'Equipamentos', preco: 'R$ 32.000,00', estoque: 5, img: '/img/img_drone.png' },
    { nome: 'Sistema de Irrigação Pro', categoria: 'Irrigação', preco: 'R$ 12.000,00', estoque: 12, img: '/img/img_equipamentos.webp' },
    { nome: 'Adubo Orgânico Premium', categoria: 'Fertilizantes', preco: 'R$ 65,00', estoque: 600, img: '/img/img_produto.webp' },
  ]
  return (
    <div>
      <div className={styles.section_header}>
        <h3>Catálogo de Produtos</h3>
        <button className={styles.add_btn}><i className="fas fa-plus" /> Novo Produto</button>
      </div>
      <div className={styles.catalog_grid}>
        {produtos.map((p, i) => (
          <div key={i} className={styles.catalog_card}>
            <div className={styles.catalog_img}>
              <Image src={p.img} alt={p.nome} fill style={{ objectFit: 'cover' }} />
            </div>
            <div className={styles.catalog_info}>
              <span className={styles.catalog_cat}>{p.categoria}</span>
              <h4>{p.nome}</h4>
              <p className={styles.catalog_price}>{p.preco}</p>
              <p className={styles.catalog_stock}>Estoque: {p.estoque} un.</p>
              <div className={styles.catalog_actions}>
                <button className={styles.icon_btn}><i className="fas fa-edit" /></button>
                <button className={styles.icon_btn} style={{ color: '#e53e3e' }}><i className="fas fa-trash" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function RelatorioTab() {
  return (
    <div>
      <h3 style={{ marginBottom: '1.5rem' }}>Relatório de Vendas</h3>
      <div className={styles.stats_grid}>
        {[
          { label: 'Janeiro', valor: 'R$ 38.200', icon: 'fas fa-calendar' },
          { label: 'Fevereiro', valor: 'R$ 42.100', icon: 'fas fa-calendar' },
          { label: 'Março', valor: 'R$ 51.400', icon: 'fas fa-calendar' },
          { label: 'Abril', valor: 'R$ 47.900', icon: 'fas fa-calendar' },
          { label: 'Maio', valor: 'R$ 58.700', icon: 'fas fa-calendar' },
          { label: 'Junho', valor: 'R$ 46.300', icon: 'fas fa-calendar' },
        ].map((m, i) => (
          <div key={i} className={styles.stat_card} style={{ borderLeft: '4px solid #45734b' }}>
            <div className={styles.stat_icon} style={{ background: '#e8f5e9' }}><i className={m.icon} style={{ color: '#45734b' }} /></div>
            <div><p className={styles.stat_label}>{m.label}</p><h2 className={styles.stat_value}>{m.valor}</h2></div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ClientesTab() {
  const clientes = [
    { nome: 'Fazenda São João', cnpj: '12.345.678/0001-90', cidade: 'Campo Grande - MS', contato: '(67) 99111-2233' },
    { nome: 'Agro Cerrado Ltda', cnpj: '98.765.432/0001-10', cidade: 'Dourados - MS', contato: '(67) 99222-3344' },
    { nome: 'Rancho Verde', cnpj: '55.444.333/0001-22', cidade: 'Três Lagoas - MS', contato: '(67) 99333-4455' },
    { nome: 'Campo Fértil S/A', cnpj: '11.222.333/0001-44', cidade: 'Corumbá - MS', contato: '(67) 99444-5566' },
    { nome: 'Sítio Bela Vista', cnpj: '77.888.999/0001-55', cidade: 'Ponta Porã - MS', contato: '(67) 99555-6677' },
  ]
  return (
    <div>
      <div className={styles.section_header}>
        <h3>Clientes</h3>
        <button className={styles.add_btn}><i className="fas fa-plus" /> Novo Cliente</button>
      </div>
      <div className={styles.table_wrapper}>
        <table className={styles.table}>
          <thead><tr><th>Nome</th><th>CNPJ</th><th>Cidade</th><th>Contato</th><th>Ações</th></tr></thead>
          <tbody>
            {clientes.map((c, i) => (
              <tr key={i}>
                <td>{c.nome}</td><td>{c.cnpj}</td><td>{c.cidade}</td><td>{c.contato}</td>
                <td>
                  <button className={styles.icon_btn}><i className="fas fa-eye" /></button>
                  <button className={styles.icon_btn}><i className="fas fa-edit" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
