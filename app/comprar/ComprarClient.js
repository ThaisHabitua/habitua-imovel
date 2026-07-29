'use client'

import Image from 'next/image'
import { useState } from 'react'

const IMOVEIS = [
  { id: 1, preco: 'R$ 980.000', precoNum: 980000, tipo: 'Casa', local: 'Alphaville, Barueri', quartos: 4, vagas: 3, area: '280m²', tag: 'DESTAQUE', bg: '#1C2B3A' },
  { id: 2, preco: 'R$ 540.000', precoNum: 540000, tipo: 'Casa', local: 'Morumbi, São Paulo', quartos: 3, vagas: 2, area: '140m²', tag: 'NOVO', bg: '#2C1810' },
  { id: 3, preco: 'R$ 420.000', precoNum: 420000, tipo: 'Apartamento', local: 'Pinheiros, São Paulo', quartos: 2, vagas: 1, area: '85m²', tag: 'EXCLUSIVO', bg: '#0F2027' },
  { id: 4, preco: 'R$ 1.200.000', precoNum: 1200000, tipo: 'Casa', local: 'Granja Viana, Cotia', quartos: 4, vagas: 4, area: '320m²', tag: 'DESTAQUE', bg: '#1C2B3A' },
  { id: 5, preco: 'R$ 310.000', precoNum: 310000, tipo: 'Apartamento', local: 'Vila Mariana, São Paulo', quartos: 2, vagas: 1, area: '62m²', tag: 'NOVO', bg: '#2C1810' },
  { id: 6, preco: 'R$ 680.000', precoNum: 680000, tipo: 'Condomínio', local: 'Alphaville, Barueri', quartos: 3, vagas: 2, area: '160m²', tag: 'EXCLUSIVO', bg: '#0F2027' },
]

export default function ComprarClient() {
  const [tipoFiltro, setTipoFiltro] = useState('Todos')
  const [precoFiltro, setPrecoFiltro] = useState('Qualquer valor')
  const [quartosFiltro, setQuartosFiltro] = useState('Qualquer')

  const imoveisFiltrados = IMOVEIS.filter((im) => {
    if (tipoFiltro !== 'Todos' && im.tipo !== tipoFiltro) return false
    if (quartosFiltro !== 'Qualquer' && im.quartos !== parseInt(quartosFiltro)) return false
    if (precoFiltro === 'Até R$ 500.000' && im.precoNum > 500000) return false
    if (precoFiltro === 'R$ 500.000 a R$ 1.000.000' && (im.precoNum < 500000 || im.precoNum > 1000000)) return false
    if (precoFiltro === 'Acima de R$ 1.000.000' && im.precoNum < 1000000) return false
    return true
  })

  return (
    <main>

      {/* NAVEGACAO */}
      <nav style={{
        background: '#0A0A0A',
        height: '88px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 48px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '0.5px solid rgba(201,169,110,0.25)',
      }}>
        <a href="/">
          <Image src="/logo.png" alt="Habitua Imovel" width={280} height={90} style={{ objectFit: 'contain' }} />
        </a>
        <div style={{ display: 'flex', gap: '36px' }}>
          <a href="/comprar" style={{ color: '#C9A96E', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Comprar</a>
          <a href="/vender" style={{ color: '#FFFFFF', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Vender</a>
          <a href="/lancamentos" style={{ color: '#FFFFFF', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Lançamentos</a>
          <a href="/sobre-nos" style={{ color: '#FFFFFF', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Sobre nós</a>
          <a href="/blog" style={{ color: '#FFFFFF', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Blog</a>
        </div>
        <a
          href="https://wa.me/5511960237130"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: '#C9A96E', color: '#0A0A0A', border: 'none',
            padding: '14px 30px', fontSize: '15px', fontWeight: '800',
            borderRadius: '4px', cursor: 'pointer', letterSpacing: '1px', fontFamily: 'inherit',
            textDecoration: 'none', display: 'inline-block',
          }}
        >
          Fale com um consultor
        </a>
      </nav>

      {/* HERO */}
      <section style={{ background: '#0A0A0A', padding: '64px 48px 48px', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center',
          background: 'rgba(201,169,110,0.12)', border: '1px solid rgba(201,169,110,0.5)',
          color: '#C9A96E', fontSize: '13px', letterSpacing: '3px',
          padding: '10px 22px', borderRadius: '2px', marginBottom: '24px', fontWeight: '800',
        }}>
          ENCONTRE SEU IMÓVEL
        </div>
        <h1 style={{
          fontSize: '44px', fontWeight: '800', color: '#FFFFFF',
          lineHeight: '1.15', letterSpacing: '-1px',
          maxWidth: '700px', margin: '0 auto',
        }}>
          Imóveis à venda
        </h1>
      </section>

      {/* FILTROS */}
      <section style={{ padding: '32px 48px', background: '#F9F8F5', borderBottom: '1px solid #E8E6E1' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>TIPO DE IMÓVEL</label>
            <select
              value={tipoFiltro}
              onChange={(e) => setTipoFiltro(e.target.value)}
              style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '13px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '700', background: '#fff' }}
            >
              <option value="Todos">Todos os tipos</option>
              <option value="Casa">Casa</option>
              <option value="Apartamento">Apartamento</option>
              <option value="Condomínio">Condomínio</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>FAIXA DE PREÇO</label>
            <select
              value={precoFiltro}
              onChange={(e) => setPrecoFiltro(e.target.value)}
              style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '13px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '700', background: '#fff' }}
            >
              <option>Qualquer valor</option>
              <option>Até R$ 500.000</option>
              <option>R$ 500.000 a R$ 1.000.000</option>
              <option>Acima de R$ 1.000.000</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>QUARTOS</label>
            <select
              value={quartosFiltro}
              onChange={(e) => setQuartosFiltro(e.target.value)}
              style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '13px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '700', background: '#fff' }}
            >
              <option value="Qualquer">Qualquer</option>
              <option value="2">2 quartos</option>
              <option value="3">3 quartos</option>
              <option value="4">4 quartos</option>
            </select>
          </div>
        </div>
      </section>

      {/* LISTAGEM */}
      <section style={{ padding: '64px 48px', background: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ marginBottom: '32px', fontSize: '16px', color: '#1a1a1a', fontWeight: '700' }}>
            {imoveisFiltrados.length} {imoveisFiltrados.length === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}
          </div>

          {imoveisFiltrados.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '64px 0', color: '#1a1a1a', fontSize: '18px', fontWeight: '700' }}>
              Nenhum imóvel encontrado com esses filtros. Tente ajustar a busca.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
              {imoveisFiltrados.map((im) => (
                <div key={im.id} style={{ border: '1px solid #E0DDD8', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer' }}>
                  <div style={{ height: '200px', background: im.bg, display: 'flex', alignItems: 'flex-start', padding: '14px' }}>
                    <span style={{ background: '#C9A96E', color: '#3a2500', fontSize: '12px', padding: '6px 14px', borderRadius: '2px', letterSpacing: '1.5px', fontWeight: '900' }}>{im.tag}</span>
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div style={{ fontSize: '28px', fontWeight: '800', color: '#0A0A0A', marginBottom: '6px' }}>{im.preco}</div>
                    <div style={{ fontSize: '16px', color: '#1a1a1a', marginBottom: '16px', fontWeight: '700' }}>{im.tipo} - {im.local}</div>
                    <div style={{ display: 'flex', gap: '20px', paddingTop: '16px', borderTop: '1px solid #ECEAE5' }}>
                      <span style={{ fontSize: '15px', color: '#1a1a1a', fontWeight: '700' }}>{im.quartos} quartos</span>
                      <span style={{ fontSize: '15px', color: '#1a1a1a', fontWeight: '700' }}>{im.vagas} vagas</span>
                      <span style={{ fontSize: '15px', color: '#1a1a1a', fontWeight: '700' }}>{im.area}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#0A0A0A', padding: '80px 48px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#FFFFFF', marginBottom: '16px', lineHeight: '1.2' }}>
          Não encontrou o que procura?
        </h2>
        <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '32px', fontWeight: '700' }}>
          Fale com um consultor e ele te ajuda a encontrar o imóvel ideal.
        </p>
        <a href="https://wa.me/5511960237130" target="_blank" rel="noopener noreferrer" style={{ background: '#C9A96E', color: '#0A0A0A', border: 'none', padding: '17px 38px', fontSize: '16px', fontWeight: '800', borderRadius: '4px', cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '1px', textDecoration: 'none', display: 'inline-block' }}>
          Falar pelo WhatsApp
        </a>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#050505', padding: '40px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '0.5px solid rgba(201,169,110,0.2)' }}>
        <Image src="/logo.png" alt="Habitua Imovel" width={220} height={71} style={{ objectFit: 'contain' }} />
        <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', fontWeight: '700' }}>© 2025 Habitua Imóvel. Todos os direitos reservados.</div>
        <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', fontWeight: '700' }}>CRECI-SP</div>
      </footer>

      {/* BOTAO FLUTUANTE WHATSAPP */}
      <a href="https://wa.me/5511960237130" target="_blank" rel="noopener noreferrer" className="whatsapp-pulse" style={{ position: 'fixed', bottom: '28px', right: '28px', width: '60px', height: '60px', background: '#25D366', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', zIndex: 999, textDecoration: 'none' }} aria-label="Falar no WhatsApp">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.149-.15.347-.397.521-.595.174-.198.232-.347.349-.595.116-.247.024-.578-.04-.776-.064-.198-.43-1.029-.59-1.408-.16-.378-.323-.327-.448-.327-.124 0-.27-.012-.49-.012-.22 0-.578.082-.882.41-.305.327-1.163 1.137-1.163 2.769 0 1.633 1.186 3.208 1.351 3.432.165.224 2.282 3.477 5.531 4.741 3.249 1.264 3.249.842 3.834.79.585-.05 1.876-.766 2.142-1.508.265-.74.265-1.376.184-1.508-.082-.132-.297-.21-.594-.36z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.116.552 4.103 1.518 5.83L0 24l6.305-1.654A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.93 0-3.74-.51-5.318-1.404l-.382-.222-3.748.983 1.001-3.654-.249-.39A9.94 9.94 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
        </svg>
      </a>

    </main>
  )
}