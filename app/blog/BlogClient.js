'use client'

import Image from 'next/image'
import { useState } from 'react'

const ARTIGOS = [
  { id: 1, categoria: 'Financiamento', titulo: 'Como usar o FGTS para comprar seu primeiro imóvel', resumo: 'Entenda as regras, os limites e o passo a passo para usar o FGTS na compra da casa própria.', tempo: '8 min de leitura', data: '12 jun 2025', bg: '#1C2B3A' },
  { id: 2, categoria: 'Guia de bairros', titulo: 'Alphaville: tudo o que você precisa saber antes de morar', resumo: 'Infraestrutura, segurança, valorização e o que considerar antes de escolher Alphaville.', tempo: '6 min de leitura', data: '5 jun 2025', bg: '#2C1810' },
  { id: 3, categoria: 'Mercado', titulo: 'Taxa Selic em queda: é hora de comprar imóvel?', resumo: 'Como a queda da Selic impacta o financiamento imobiliário e o momento de compra.', tempo: '5 min de leitura', data: '28 mai 2025', bg: '#0F2027' },
  { id: 4, categoria: 'Guia de bairros', titulo: 'Morumbi: por que a região continua em alta', resumo: 'Conheça os diferenciais do bairro mais valorizado da zona sul de São Paulo.', tempo: '7 min de leitura', data: '20 mai 2025', bg: '#1C2B3A' },
  { id: 5, categoria: 'Financiamento', titulo: 'Entenda as diferenças entre SAC e Tabela Price', resumo: 'Qual sistema de amortização escolher para o seu financiamento imobiliário.', tempo: '9 min de leitura', data: '14 mai 2025', bg: '#2C1810' },
  { id: 6, categoria: 'Mercado', titulo: '5 sinais de que é hora de vender seu imóvel', resumo: 'Indicadores de mercado que mostram o melhor momento para colocar o imóvel à venda.', tempo: '6 min de leitura', data: '7 mai 2025', bg: '#0F2027' },
]

export default function BlogClient() {
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todos')

  const artigosFiltrados = categoriaFiltro === 'Todos'
    ? ARTIGOS
    : ARTIGOS.filter((a) => a.categoria === categoriaFiltro)

  const categorias = ['Todos', 'Financiamento', 'Guia de bairros', 'Mercado']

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
          <a href="/comprar" style={{ color: '#FFFFFF', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Comprar</a>
          <a href="/vender" style={{ color: '#FFFFFF', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Vender</a>
          <a href="/lancamentos" style={{ color: '#FFFFFF', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Lançamentos</a>
          <a href="/sobre-nos" style={{ color: '#FFFFFF', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Sobre nós</a>
          <a href="/blog" style={{ color: '#C9A96E', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Blog</a>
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
          DICAS E CONTEÚDO
        </div>
        <h1 style={{
          fontSize: '44px', fontWeight: '800', color: '#FFFFFF',
          lineHeight: '1.15', letterSpacing: '-1px',
          maxWidth: '700px', margin: '0 auto',
        }}>
          Blog da Habitua Imóvel
        </h1>
      </section>

      {/* FILTRO DE CATEGORIA */}
      <section style={{ padding: '32px 48px', background: '#F9F8F5', borderBottom: '1px solid #E8E6E1' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaFiltro(cat)}
              style={{
                background: categoriaFiltro === cat ? '#0A0A0A' : '#fff',
                color: categoriaFiltro === cat ? '#C9A96E' : '#1a1a1a',
                border: categoriaFiltro === cat ? '1px solid #0A0A0A' : '2px solid #1a1a1a',
                padding: '11px 24px',
                fontSize: '15px',
                fontWeight: '700',
                borderRadius: '20px',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* LISTAGEM DE ARTIGOS */}
      <section style={{ padding: '64px 48px', background: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ marginBottom: '32px', fontSize: '16px', color: '#1a1a1a', fontWeight: '700' }}>
            {artigosFiltrados.length} {artigosFiltrados.length === 1 ? 'artigo encontrado' : 'artigos encontrados'}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {artigosFiltrados.map((art) => (
              <div key={art.id} style={{ border: '1px solid #E0DDD8', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer' }}>
                <div style={{ height: '160px', background: art.bg }} />
                <div style={{ padding: '22px' }}>
                  <div style={{ fontSize: '13px', color: '#8B6D3F', letterSpacing: '1.5px', fontWeight: '800', marginBottom: '10px' }}>{art.categoria.toUpperCase()}</div>
                  <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0A0A0A', lineHeight: '1.5', marginBottom: '10px' }}>{art.titulo}</h3>
                  <p style={{ fontSize: '15px', color: '#1a1a1a', lineHeight: '1.7', marginBottom: '14px', fontWeight: '600' }}>{art.resumo}</p>
                  <div style={{ fontSize: '14px', color: '#444', fontWeight: '700' }}>{art.tempo} · {art.data}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section style={{ background: '#0A0A0A', padding: '80px 48px', textAlign: 'center' }}>
        <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '20px', fontWeight: '800' }}>NÃO PERCA NENHUM ARTIGO</div>
        <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#FFFFFF', marginBottom: '16px', lineHeight: '1.2' }}>
          Receba nossas dicas por e-mail
        </h2>
        <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.9)', marginBottom: '32px', fontWeight: '700' }}>
          Conteúdo sobre mercado imobiliário, financiamento e bairros, direto na sua caixa de entrada.
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', maxWidth: '480px', margin: '0 auto' }}>
          <input type="email" placeholder="Seu melhor e-mail" style={{ flex: 1, border: 'none', borderRadius: '4px', padding: '15px 16px', fontSize: '15px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '600' }} />
          <button style={{ background: '#C9A96E', color: '#0A0A0A', border: 'none', padding: '15px 26px', fontSize: '15px', fontWeight: '800', borderRadius: '4px', cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>
            Inscrever-se
          </button>
        </div>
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