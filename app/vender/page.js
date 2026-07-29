export const metadata = {
  title: 'Vender Imóvel | Habitua Imóvel',
  description: 'Venda seu imóvel com segurança e o melhor preço. Avaliação gratuita, divulgação profissional e acompanhamento completo com a Habitua Imóvel.',
}

import Image from 'next/image'

export default function Vender() {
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
          <a href="/vender" style={{ color: '#C9A96E', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Vender</a>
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
          VENDA COM A HABITUA
        </div>
        <h1 style={{
          fontSize: '52px', fontWeight: '800', color: '#FFFFFF',
          lineHeight: '1.15', letterSpacing: '-1px',
          maxWidth: '720px', margin: '0 auto 20px',
        }}>
          Venda seu imóvel com<br /><span style={{ color: '#C9A96E' }}>segurança e o melhor preço</span>
        </h1>
        <p style={{ fontSize: '19px', color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.7', fontWeight: '700' }}>
          Avaliação gratuita, divulgação profissional e acompanhamento completo até a assinatura do contrato.
        </p>
      </section>

      {/* COMO FUNCIONA */}
      <section style={{ padding: '80px 48px', background: '#fff' }}>
        <div style={{ marginBottom: '48px', textAlign: 'center' }}>
          <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '10px', fontWeight: '800' }}>PROCESSO SIMPLES</div>
          <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#0A0A0A' }}>Como funciona vender com a Habitua</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px', maxWidth: '1100px', margin: '0 auto' }}>
          {[
            { num: '1', title: 'Avaliação gratuita', desc: 'Nosso time visita o imóvel e define o valor justo de mercado, sem custo algum.' },
            { num: '2', title: 'Divulgação profissional', desc: 'Fotos de qualidade, anúncio otimizado e divulgação nos principais canais.' },
            { num: '3', title: 'Visitas acompanhadas', desc: 'Um consultor Habitua acompanha todas as visitas, filtrando interessados reais.' },
            { num: '4', title: 'Negociação e contrato', desc: 'Cuidamos da proposta, documentação e assinatura com total segurança jurídica.' },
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

      {/* VANTAGENS */}
      <section style={{ padding: '80px 48px', background: '#F9F8F5' }}>
        <div style={{ marginBottom: '48px', textAlign: 'center' }}>
          <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '10px', fontWeight: '800' }}>POR QUE A HABITUA</div>
          <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#0A0A0A' }}>Vantagens de vender com a gente</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
          {[
            { title: 'Avaliação justa', desc: 'Precificamos seu imóvel com base em dados reais de mercado, sem subvalorizar ou inflar o preço.' },
            { title: 'Sem burocracia', desc: 'Cuidamos de toda a parte jurídica e documental para que você não precise se preocupar com nada.' },
            { title: 'Atendimento dedicado', desc: 'Um consultor exclusivo acompanha você do início da avaliação até a entrega das chaves.' },
            { title: 'Divulgação ampla', desc: 'Seu imóvel é divulgado nos principais portais e redes sociais, alcançando mais compradores.' },
            { title: '15 anos de experiência', desc: 'Mais de 1.200 famílias já confiaram na Habitua para vender seus imóveis com segurança.' },
            { title: 'Visitas qualificadas', desc: 'Filtramos interessados reais para evitar visitas desnecessárias e perda de tempo.' },
          ].map((item, i) => (
            <div key={i} style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: '8px', padding: '28px' }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: '50%',
                background: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0A0A0A', marginBottom: '8px' }}>{item.title}</h3>
              <p style={{ fontSize: '16px', color: '#1a1a1a', lineHeight: '1.7', fontWeight: '600' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORMULARIO CADASTRO */}
      <section style={{ padding: '80px 48px', background: '#fff' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '10px', fontWeight: '800' }}>CADASTRE SEU IMÓVEL</div>
            <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#0A0A0A' }}>Peça sua avaliação gratuita</h2>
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

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>TIPO DE IMÓVEL</label>
                <select style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '600', background: '#fff' }}>
                  <option>Casa</option>
                  <option>Apartamento</option>
                  <option>Condomínio</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>BAIRRO</label>
                <input type="text" placeholder="Bairro do imóvel" style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '600', background: '#fff' }} />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', color: '#0A0A0A', letterSpacing: '1px', fontWeight: '800' }}>INFORMAÇÕES ADICIONAIS</label>
              <textarea placeholder="Conte um pouco sobre o imóvel: metragem, quartos, estado de conservação..." rows={4} style={{ border: '2px solid #1a1a1a', borderRadius: '4px', padding: '14px 12px', fontSize: '16px', fontFamily: 'inherit', color: '#0A0A0A', fontWeight: '600', background: '#fff', resize: 'vertical' }} />
            </div>

            <button type="submit" style={{
              background: '#C9A96E', color: '#0A0A0A', border: 'none',
              padding: '17px 32px', fontSize: '16px', fontWeight: '800',
              borderRadius: '4px', cursor: 'pointer', letterSpacing: '1px', fontFamily: 'inherit',
              marginTop: '8px',
            }}>
              Solicitar avaliação gratuita
            </button>
          </form>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#0A0A0A', padding: '80px 48px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#FFFFFF', marginBottom: '16px', lineHeight: '1.2' }}>
          Prefere falar diretamente com um consultor?
        </h2>
        <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '32px', fontWeight: '700' }}>
          Tire suas dúvidas sobre avaliação e venda pelo WhatsApp.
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
