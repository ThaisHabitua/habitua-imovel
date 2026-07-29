export const metadata = {
  title: 'Contato | Habitua Imóvel',
  description: 'Fale com a Habitua Imóvel. Tire suas dúvidas, agende uma visita ou peça uma avaliação gratuita do seu imóvel. Atendimento de segunda a sexta, 9h às 18h.',
}

import Image from 'next/image'

export default function Contato() {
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
          FALE COM A HABITUA
        </div>
        <h1 style={{
          fontSize: '52px', fontWeight: '800', color: '#FFFFFF',
          lineHeight: '1.15', letterSpacing: '-1px',
          maxWidth: '700px', margin: '0 auto 20px',
        }}>
          Estamos prontos para<br />ouvir <span style={{ color: '#C9A96E' }}>você</span>
        </h1>
        <p style={{ fontSize: '19px', color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.7', fontWeight: '700' }}>
          Tire suas dúvidas, agende uma visita ou peça uma avaliação gratuita do seu imóvel.
        </p>
      </section>

      {/* FORMULARIO + INFO */}
      <section style={{ padding: '80px 48px', background: '#fff' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '64px', maxWidth: '1100px', margin: '0 auto' }}>

          {/* FORMULARIO */}
          <div>
            <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '10px', fontWeight: '800' }}>ENVIE UMA MENSAGEM</div>
            <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0A0A0A', marginBottom: '28px' }}>Preencha o formulário</h2>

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
                <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>ASSUNTO</label>
                <select style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '600', background: '#fff' }}>
                  <option>Quero comprar um imóvel</option>
                  <option>Quero vender meu imóvel</option>
                  <option>Quero saber sobre lançamentos</option>
                  <option>Outro assunto</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>MENSAGEM</label>
                <textarea placeholder="Conte um pouco sobre o que você procura..." rows={5} style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '600', background: '#fff', resize: 'vertical' }} />
              </div>

              <button type="submit" style={{
                background: '#C9A96E', color: '#0A0A0A', border: 'none',
                padding: '17px 32px', fontSize: '16px', fontWeight: '800',
                borderRadius: '4px', cursor: 'pointer', letterSpacing: '1px', fontFamily: 'inherit',
                marginTop: '8px',
              }}>
                Enviar mensagem
              </button>
            </form>
          </div>

          {/* INFO DE CONTATO */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '0px', fontWeight: '800' }}>NOSSOS CONTATOS</div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%', background: '#0A0A0A',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="2"><path d="M12 21s-7-7.5-7-12a7 7 0 1114 0c0 4.5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
              </div>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: '#0A0A0A', marginBottom: '4px' }}>Endereço</div>
                <div style={{ fontSize: '16px', color: '#1a1a1a', lineHeight: '1.6', fontWeight: '600' }}>
                  Av. Duquesa de Goiás, 155 - Real Parque<br />São Paulo - SP, 05686-000
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%', background: '#0A0A0A',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
              </div>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: '#0A0A0A', marginBottom: '4px' }}>Telefone / WhatsApp</div>
                <a href="https://wa.me/5511960237130" target="_blank" rel="noopener noreferrer" style={{ fontSize: '16px', color: '#1a1a1a', fontWeight: '700', textDecoration: 'none' }}>
                  (11) 96023-7130
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%', background: '#0A0A0A',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="2"><path d="M4 4h16v16H4V4z" /><path d="M22 6l-10 7L2 6" /></svg>
              </div>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: '#0A0A0A', marginBottom: '4px' }}>E-mail</div>
                <div style={{ fontSize: '16px', color: '#1a1a1a', fontWeight: '600' }}>contato@habituaimovel.com.br</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%', background: '#0A0A0A',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
              </div>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: '#0A0A0A', marginBottom: '4px' }}>Horário de atendimento</div>
                <div style={{ fontSize: '16px', color: '#1a1a1a', fontWeight: '600' }}>Segunda a sexta, 9h às 18h</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
              {['instagram', 'facebook', 'whatsapp'].map((soc) => (
                <div key={soc} style={{
                  width: '44px', height: '44px', borderRadius: '4px',
                  border: '1.5px solid #1a1a1a', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                }}>
                  {soc === 'instagram' && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="#0A0A0A" /></svg>}
                  {soc === 'facebook' && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="2"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>}
                  {soc === 'whatsapp' && <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A0A0A"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.149-.15.347-.397.521-.595.174-.198.232-.347.349-.595.116-.247.024-.578-.04-.776-.064-.198-.43-1.029-.59-1.408-.16-.378-.323-.327-.448-.327-.124 0-.27-.012-.49-.012-.22 0-.578.082-.882.41-.305.327-1.163 1.137-1.163 2.769 0 1.633 1.186 3.208 1.351 3.432.165.224 2.282 3.477 5.531 4.741 3.249 1.264 3.249.842 3.834.79.585-.05 1.876-.766 2.142-1.508.265-.74.265-1.376.184-1.508-.082-.132-.297-.21-.594-.36z" /><path d="M12 0C5.373 0 0 5.373 0 12c0 2.116.552 4.103 1.518 5.83L0 24l6.305-1.654A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.93 0-3.74-.51-5.318-1.404l-.382-.222-3.748.983 1.001-3.654-.249-.39A9.94 9.94 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" /></svg>}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* MAPA */}
      <section style={{ padding: '0 48px 80px', background: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <iframe
            title="Localização Habitua Imóvel"
            width="100%"
            height="420"
            style={{ border: 0, borderRadius: '8px' }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Av.+Duquesa+de+Goi%C3%A1s,+155+-+Real+Parque,+S%C3%A3o+Paulo+-+SP,+05686-000&output=embed"
          ></iframe>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#050505', padding: '40px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '0.5px solid rgba(201,169,110,0.2)' }}>
        <Image src="/logo.png" alt="Habitua Imovel" width={220} height={71} style={{ objectFit: 'contain' }} />
        <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', fontWeight: '700' }}>© 2025 Habitua Imóvel. Todos os direitos reservados.</div>
        <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', fontWeight: '700' }}>CRECI-SP</div>
      </footer>

      {/* BOTAO FLUTUANTE WHATSAPP */}
      <a href="https://wa.me/5511960237130" target="_blank" rel="noopener noreferrer" style={{ position: 'fixed', bottom: '28px', right: '28px', width: '60px', height: '60px', background: '#25D366', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', zIndex: 999, textDecoration: 'none' }} aria-label="Falar no WhatsApp">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.149-.15.347-.397.521-.595.174-.198.232-.347.349-.595.116-.247.024-.578-.04-.776-.064-.198-.43-1.029-.59-1.408-.16-.378-.323-.327-.448-.327-.124 0-.27-.012-.49-.012-.22 0-.578.082-.882.41-.305.327-1.163 1.137-1.163 2.769 0 1.633 1.186 3.208 1.351 3.432.165.224 2.282 3.477 5.531 4.741 3.249 1.264 3.249.842 3.834.79.585-.05 1.876-.766 2.142-1.508.265-.74.265-1.376.184-1.508-.082-.132-.297-.21-.594-.36z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.116.552 4.103 1.518 5.83L0 24l6.305-1.654A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.93 0-3.74-.51-5.318-1.404l-.382-.222-3.748.983 1.001-3.654-.249-.39A9.94 9.94 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
        </svg>
      </a>

    </main>
  )
}
