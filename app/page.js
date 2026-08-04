export const metadata = {
  title: 'Habitua Imóvel | A vida é feita de mudanças',
  description: 'Encontre o imóvel ideal para sua família com a Habitua Imóvel. Mais de 15 anos ajudando famílias a realizar o sonho da casa própria em São Paulo.',
}

import Image from 'next/image'

export default function Home() {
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
          <a href="/blog" style={{ color: '#FFFFFF', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Blog</a>
        </div>
        <a
          href="https://wa.me/5511960237130"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: '#6B3A2A', color: '#0A0A0A', border: 'none',
            padding: '14px 30px', fontSize: '15px', fontWeight: '800',
            borderRadius: '4px', cursor: 'pointer', letterSpacing: '1px', fontFamily: 'inherit',
            textDecoration: 'none', display: 'inline-block',
          }}
        >
          Fale com um consultor
        </a>
      </nav>

      {/* HERO */}
      <section style={{ background: '#0A0A0A', padding: '96px 48px 72px', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center',
          background: 'rgba(201,169,110,0.12)', border: '1px solid rgba(201,169,110,0.5)',
          color: '#6B3A2A', fontSize: '13px', letterSpacing: '3px',
          padding: '10px 22px', borderRadius: '2px', marginBottom: '32px', fontWeight: '800',
        }}>
          IMOBILIÁRIA DE CONFIANÇA
        </div>
        <h1 style={{
          fontSize: '64px', fontWeight: '800', color: '#FFFFFF',
          lineHeight: '1.1', letterSpacing: '-1px',
          maxWidth: '720px', margin: '0 auto 20px',
        }}>
          Encontre o lar perfeito<br />para a sua <span style={{ color: '#6B3A2A' }}>família</span>
        </h1>
        <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.9)', marginBottom: '48px', lineHeight: '1.7', fontWeight: '700' }}>
          Mais de 15 anos ajudando famílias a realizar o sonho da casa própria.
        </p>

        <div style={{
          background: '#fff', borderRadius: '8px', padding: '28px',
          maxWidth: '740px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto',
          gap: '16px', alignItems: 'end',
          border: '1.5px solid #6B3A2A',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left' }}>
            <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '2px', fontWeight: '900' }}>TIPO</label>
            <select style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '17px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '800', background: '#fff', width: '100%' }}>
              <option>Casa</option>
              <option>Apartamento</option>
              <option>Condomínio</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left' }}>
            <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '2px', fontWeight: '900' }}>LOCALIZAÇÃO</label>
            <input type="text" placeholder="Bairro ou cidade..." style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '17px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '700', background: '#fff', width: '100%' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left' }}>
            <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '2px', fontWeight: '900' }}>PREÇO ATÉ</label>
            <select style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '17px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '800', background: '#fff', width: '100%' }}>
              <option>Qualquer valor</option>
              <option>R$ 300.000</option>
              <option>R$ 500.000</option>
              <option>R$ 1.000.000</option>
            </select>
          </div>
          <button style={{
            background: '#6B3A2A', color: '#0A0A0A', border: 'none',
            borderRadius: '4px', padding: '16px 24px', fontSize: '17px',
            fontWeight: '800', cursor: 'pointer', fontFamily: 'inherit',
            letterSpacing: '0.5px', whiteSpace: 'nowrap',
          }}>
            Buscar
          </button>
        </div>
      </section>

      {/* STATS */}
      <div style={{ background: '#111', display: 'flex', justifyContent: 'center' }}>
        {[
          { num: '380+', label: 'Imóveis ativos' },
          { num: '1.200+', label: 'Famílias atendidas' },
          { num: '15 anos', label: 'De experiência' },
          { num: '98%', label: 'Satisfação' },
        ].map((s, i) => (
          <div key={i} style={{ padding: '28px 48px', textAlign: 'center', borderRight: i < 3 ? '0.5px solid rgba(255,255,255,0.1)' : 'none' }}>
            <div style={{ color: '#6B3A2A', fontSize: '30px', fontWeight: '800' }}>{s.num}</div>
            <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14px', letterSpacing: '1px', marginTop: '6px', fontWeight: '700' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* IMOVEIS EM DESTAQUE */}
      <section style={{ padding: '80px 48px', background: '#fff' }}>
        <div style={{ marginBottom: '40px' }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(107,58,42,0.08)', border: '1px solid rgba(107,58,42,0.3)',
            fontSize: '13px', letterSpacing: '3px', color: '#6B3A2A',
            padding: '8px 20px', borderRadius: '20px', marginBottom: '10px', fontWeight: '800',
          }}>SELEÇÃO ESPECIAL</div>
          <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#0A0A0A' }}>Imóveis em destaque</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {[
            { preco: 'R$ 980.000', tipo: 'Casa', local: 'Alphaville, Barueri', quartos: 4, vagas: 3, area: '280m²', tag: 'DESTAQUE', bg: '#1C2B3A' },
            { preco: 'R$ 540.000', tipo: 'Casa', local: 'Morumbi, São Paulo', quartos: 3, vagas: 2, area: '140m²', tag: 'NOVO', bg: '#2C1810' },
            { preco: 'R$ 420.000', tipo: 'Apartamento', local: 'Pinheiros, São Paulo', quartos: 2, vagas: 1, area: '85m²', tag: 'EXCLUSIVO', bg: '#0F2027' },
          ].map((im, i) => (
            <div key={i} style={{ border: '1px solid #E0DDD8', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer' }}>
              <div style={{ height: '200px', background: im.bg, display: 'flex', alignItems: 'flex-start', padding: '14px' }}>
                <span style={{ background: '#6B3A2A', color: '#3a2500', fontSize: '12px', padding: '6px 14px', borderRadius: '2px', letterSpacing: '1.5px', fontWeight: '900' }}>{im.tag}</span>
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
      </section>

      {/* COMO FUNCIONA */}
      <section style={{ padding: '80px 48px', background: '#F9F8F5' }}>
        <div style={{ marginBottom: '48px', textAlign: 'center' }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(107,58,42,0.08)', border: '1px solid rgba(107,58,42,0.3)',
            fontSize: '13px', letterSpacing: '3px', color: '#6B3A2A',
            padding: '8px 20px', borderRadius: '20px', marginBottom: '10px', fontWeight: '800',
          }}>PROCESSO SIMPLES</div>
          <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#0A0A0A' }}>Do sonho às chaves em 4 etapas</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px', maxWidth: '1100px', margin: '0 auto' }}>
          {[
            { num: '1', title: 'Busque e filtre', desc: 'Use nossa busca avançada para encontrar imóveis por bairro, tipo e preço.' },
            { num: '2', title: 'Agende a visita', desc: 'Escolha a melhor data e nosso consultor te acompanha pessoalmente.' },
            { num: '3', title: 'Faça a proposta', desc: 'Cuidamos de toda a negociação e documentação com segurança jurídica.' },
            { num: '4', title: 'Receba as chaves', desc: 'Acompanhamos até a entrega final. Bem-vindo ao seu novo lar.' },
          ].map((step, i) => (
            <div key={i} style={{ textAlign: 'left' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%',
                background: '#0A0A0A', color: '#C9A96E',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '20px', fontWeight: '800', marginBottom: '16px',
              }}>
                {step.num}
              </div>
              <h3 style={{ fontSize: '19px', fontWeight: '800', color: '#0A0A0A', marginBottom: '8px' }}>{step.title}</h3>
              <p style={{ fontSize: '16px', color: '#1a1a1a', lineHeight: '1.7', fontWeight: '600' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section style={{ padding: '80px 48px', background: '#fff' }}>
        <div style={{ marginBottom: '48px', textAlign: 'center' }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(107,58,42,0.08)', border: '1px solid rgba(107,58,42,0.3)',
            fontSize: '13px', letterSpacing: '3px', color: '#6B3A2A',
            padding: '8px 20px', borderRadius: '20px', marginBottom: '10px', fontWeight: '800',
          }}>QUEM JÁ MUDOU DE VIDA</div>
          <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#0A0A0A' }}>O que nossas famílias dizem</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
          {[
            { quote: 'A Habitua tornou o processo de compra muito mais tranquilo. Nos sentimos acolhidos do início ao fim.', name: 'Rafael Mendes', loc: 'Comprou em Alphaville', init: 'RM' },
            { quote: 'Consultores incríveis! Explicaram tudo sobre o financiamento e acompanharam cada etapa da documentação.', name: 'Camila Santos', loc: 'Comprou no Morumbi', init: 'CS' },
            { quote: 'Em 3 meses encontramos a casa dos nossos sonhos. Profissionalismo e atenção que raramente se vê.', name: 'Lucas & Fernanda', loc: 'Compraram em Pinheiros', init: 'LF' },
          ].map((dep, i) => (
            <div key={i} style={{ border: '1px solid #E8E6E1', borderRadius: '8px', padding: '28px' }}>
              <div style={{ color: '#6B3A2A', fontSize: '18px', marginBottom: '16px', letterSpacing: '2px' }}>★★★★★</div>
              <p style={{ fontSize: '16px', color: '#1a1a1a', lineHeight: '1.8', fontStyle: 'italic', marginBottom: '20px', fontWeight: '600' }}>"{dep.quote}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: '#0A0A0A', color: '#C9A96E',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '14px', fontWeight: '800',
                }}>
                  {dep.init}
                </div>
                <div>
                  <div style={{ fontSize: '16px', fontWeight: '800', color: '#0A0A0A' }}>{dep.name}</div>
                  <div style={{ fontSize: '14px', color: '#444', fontWeight: '700' }}>{dep.loc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#0A0A0A', padding: '96px 48px', textAlign: 'center' }}>
        <div style={{
          display: 'inline-block',
          background: 'rgba(201,169,110,0.12)', border: '1px solid rgba(201,169,110,0.5)',
          fontSize: '13px', letterSpacing: '3px', color: '#C9A96E',
          padding: '8px 20px', borderRadius: '20px', marginBottom: '20px', fontWeight: '800',
        }}>PRONTO PARA MUDAR?</div>
        <h2 style={{ fontSize: '48px', fontWeight: '800', color: '#FFFFFF', marginBottom: '16px', lineHeight: '1.15' }}>
          A vida é feita de mudanças.<br /><span style={{ color: '#6B3A2A' }}>A sua começa aqui.</span>
        </h2>
        <p style={{ fontSize: '19px', color: 'rgba(255,255,255,0.9)', marginBottom: '40px', lineHeight: '1.7', fontWeight: '700' }}>
          Fale com um consultor Habitua e dê o primeiro passo.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
          <a href="https://wa.me/5511960237130" target="_blank" rel="noopener noreferrer" style={{ background: '#6B3A2A', color: '#0A0A0A', border: 'none', padding: '17px 38px', fontSize: '16px', fontWeight: '800', borderRadius: '4px', cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '1px', textDecoration: 'none', display: 'inline-block' }}>
            Falar pelo WhatsApp
          </a>
          <a href="/comprar" style={{ background: 'transparent', color: '#fff', border: '1.5px solid rgba(255,255,255,0.7)', padding: '17px 38px', fontSize: '16px', fontWeight: '700', borderRadius: '4px', cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '1px', textDecoration: 'none', display: 'inline-block' }}>
            Ver todos os imóveis
          </a>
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