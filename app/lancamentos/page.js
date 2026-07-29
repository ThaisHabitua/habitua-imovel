export const metadata = {
  title: 'Lançamentos | Habitua Imóvel',
  description: 'Conheça os lançamentos imobiliários em São Paulo. Condições exclusivas e as melhores unidades para quem garante a compra na planta.',
}

import Image from 'next/image'

export default function Lancamentos() {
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
          <a href="/lancamentos" style={{ color: '#C9A96E', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Lançamentos</a>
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
      <section style={{ background: '#0A0A0A', padding: '80px 48px 64px', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center',
          background: 'rgba(201,169,110,0.12)', border: '1px solid rgba(201,169,110,0.5)',
          color: '#C9A96E', fontSize: '13px', letterSpacing: '3px',
          padding: '10px 22px', borderRadius: '2px', marginBottom: '32px', fontWeight: '800',
        }}>
          NOVOS EMPREENDIMENTOS
        </div>
        <h1 style={{
          fontSize: '52px', fontWeight: '800', color: '#FFFFFF',
          lineHeight: '1.15', letterSpacing: '-1px',
          maxWidth: '720px', margin: '0 auto 20px',
        }}>
          Seja o primeiro a conhecer<br />nossos <span style={{ color: '#C9A96E' }}>lançamentos</span>
        </h1>
        <p style={{ fontSize: '19px', color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.7', fontWeight: '700' }}>
          Condições exclusivas e as melhores unidades para quem garante a compra na planta.
        </p>
      </section>

      {/* EMPREENDIMENTOS EM DESTAQUE */}
      <section style={{ padding: '80px 48px', background: '#fff' }}>
        <div style={{ marginBottom: '40px', maxWidth: '1100px', margin: '0 auto 40px' }}>
          <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '10px', fontWeight: '800' }}>EM CONSTRUÇÃO</div>
          <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#0A0A0A' }}>Empreendimentos em destaque</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
          {[
            { nome: 'Residencial Aurora', local: 'Alphaville, Barueri', entrega: 'Entrega em 2027', tag: 'LANÇAMENTO', bg: '#1C2B3A', tipos: '2 e 3 quartos' },
            { nome: 'Edifício Vivace', local: 'Morumbi, São Paulo', entrega: 'Entrega em 2026', tag: 'EM OBRAS', bg: '#2C1810', tipos: '1 e 2 quartos' },
            { nome: 'Condomínio Vivere', local: 'Granja Viana, Cotia', entrega: 'Entrega em 2028', tag: 'PRÉ-LANÇAMENTO', bg: '#0F2027', tipos: '3 e 4 quartos' },
          ].map((emp, i) => (
            <div key={i} style={{ border: '1px solid #E0DDD8', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer' }}>
              <div style={{ height: '200px', background: emp.bg, display: 'flex', alignItems: 'flex-start', padding: '14px' }}>
                <span style={{ background: '#C9A96E', color: '#3a2500', fontSize: '12px', padding: '6px 14px', borderRadius: '2px', letterSpacing: '1.5px', fontWeight: '900' }}>{emp.tag}</span>
              </div>
              <div style={{ padding: '24px' }}>
                <div style={{ fontSize: '21px', fontWeight: '800', color: '#0A0A0A', marginBottom: '6px' }}>{emp.nome}</div>
                <div style={{ fontSize: '16px', color: '#1a1a1a', marginBottom: '4px', fontWeight: '700' }}>{emp.local}</div>
                <div style={{ fontSize: '15px', color: '#444', marginBottom: '16px', fontWeight: '700' }}>{emp.entrega}</div>
                <div style={{ paddingTop: '16px', borderTop: '1px solid #ECEAE5' }}>
                  <span style={{ fontSize: '15px', color: '#1a1a1a', fontWeight: '700' }}>{emp.tipos}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TOUR VIRTUAL */}
      <section style={{ padding: '80px 48px', background: '#F9F8F5' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', maxWidth: '1100px', margin: '0 auto', alignItems: 'center' }}>
          <div style={{
            background: '#1C2B3A', borderRadius: '8px', height: '320px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px',
          }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(201,169,110,0.15)',
              border: '2px solid #C9A96E', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#C9A96E"><polygon points="5,3 19,12 5,21" /></svg>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', fontWeight: '700' }}>Tour virtual em breve</span>
          </div>
          <div>
            <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '14px', fontWeight: '800' }}>CONHEÇA ANTES DE VISITAR</div>
            <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#0A0A0A', marginBottom: '20px', lineHeight: '1.25' }}>
              Faça um tour virtual pelo apartamento decorado
            </h2>
            <p style={{ fontSize: '17px', color: '#1a1a1a', lineHeight: '1.8', fontWeight: '600' }}>
              Explore cada ambiente do empreendimento sem sair de casa. Nossos tours virtuais 360° mostram cada detalhe do apartamento decorado, da planta ao acabamento.
            </p>
          </div>
        </div>
      </section>

      {/* FORMULARIO DE INTERESSE */}
      <section style={{ padding: '80px 48px', background: '#fff' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '10px', fontWeight: '800' }}>GARANTA SUA UNIDADE</div>
            <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#0A0A0A' }}>Tenho interesse em um lançamento</h2>
          </div>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>NOME COMPLETO</label>
                <input type="text" placeholder="Seu nome" style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '600', background: '#fff' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>TELEFONE</label>
                <input type="tel" placeholder="(11) 99999-0000" style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '600', background: '#fff' }} />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>E-MAIL</label>
              <input type="email" placeholder="seuemail@exemplo.com" style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '600', background: '#fff' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>EMPREENDIMENTO DE INTERESSE</label>
              <select style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '600', background: '#fff' }}>
                <option>Residencial Aurora - Alphaville</option>
                <option>Edifício Vivace - Morumbi</option>
                <option>Condomínio Vivere - Granja Viana</option>
                <option>Ainda não sei, quero saber mais</option>
              </select>
            </div>

            <button type="submit" style={{
              background: '#C9A96E', color: '#0A0A0A', border: 'none',
              padding: '17px 32px', fontSize: '16px', fontWeight: '800',
              borderRadius: '4px', cursor: 'pointer', letterSpacing: '1px', fontFamily: 'inherit',
              marginTop: '8px',
            }}>
              Quero ser avisado
            </button>
          </form>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#0A0A0A', padding: '80px 48px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#FFFFFF', marginBottom: '16px', lineHeight: '1.2' }}>
          Quer agendar uma visita ao decorado?
        </h2>
        <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '32px', fontWeight: '700' }}>
          Fale com um consultor e garanta seu horário.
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
