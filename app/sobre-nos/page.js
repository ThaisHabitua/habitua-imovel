export const metadata = {
  title: 'Sobre Nós | Habitua Imóvel',
  description: 'Conheça a história, missão e equipe da Habitua Imóvel. Mais de 15 anos ajudando famílias a realizar o sonho da casa própria com segurança e transparência.',
}

import Image from 'next/image'

export default function SobreNos() {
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
          <a href="/sobre-nos" style={{ color: '#C9A96E', fontSize: '16px', textDecoration: 'none', letterSpacing: '0.5px', fontWeight: '700' }}>Sobre nós</a>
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
          SOBRE A HABITUA
        </div>
        <h1 style={{
          fontSize: '52px', fontWeight: '800', color: '#FFFFFF',
          lineHeight: '1.15', letterSpacing: '-1px',
          maxWidth: '720px', margin: '0 auto 20px',
        }}>
          Mais do que imóveis,<br />construímos <span style={{ color: '#C9A96E' }}>histórias</span>
        </h1>
        <p style={{ fontSize: '19px', color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.7', fontWeight: '700' }}>
          Há 15 anos ajudando famílias a encontrar não apenas um endereço, mas o lugar onde a vida acontece.
        </p>
      </section>

      {/* NOSSA HISTORIA */}
      <section style={{ padding: '80px 48px', background: '#fff' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', maxWidth: '1100px', margin: '0 auto', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '14px', fontWeight: '800' }}>NOSSA HISTÓRIA</div>
            <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#0A0A0A', marginBottom: '20px', lineHeight: '1.25' }}>
              Nascemos da convicção de que mudar de vida deveria ser mais simples
            </h2>
            <p style={{ fontSize: '17px', color: '#1a1a1a', lineHeight: '1.8', marginBottom: '16px', fontWeight: '600' }}>
              A Habitua Imóvel nasceu em 2010 com um propósito claro: tornar o processo de comprar um imóvel mais humano, transparente e tranquilo para as famílias brasileiras.
            </p>
            <p style={{ fontSize: '17px', color: '#1a1a1a', lineHeight: '1.8', fontWeight: '600' }}>
              Ao longo desses anos, já ajudamos mais de 1.200 famílias a encontrar o lar ideal, sempre acreditando que cada mudança de endereço é, na verdade, o começo de um novo capítulo.
            </p>
          </div>
          <div style={{
            background: '#1C2B3A', borderRadius: '8px', height: '320px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '15px', fontWeight: '700' }}>Foto da equipe Habitua</span>
          </div>
        </div>
      </section>

      {/* MISSAO VISAO VALORES */}
      <section style={{ padding: '80px 48px', background: '#F9F8F5' }}>
        <div style={{ marginBottom: '48px', textAlign: 'center' }}>
          <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '10px', fontWeight: '800' }}>O QUE NOS GUIA</div>
          <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#0A0A0A' }}>Missão, visão e valores</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
          {[
            { title: 'Missão', desc: 'Conectar pessoas aos imóveis certos, com segurança jurídica e cuidado humano em cada etapa da jornada.' },
            { title: 'Visão', desc: 'Ser a imobiliária mais confiável da região, reconhecida pela transparência e pelo relacionamento de longo prazo com nossos clientes.' },
            { title: 'Valores', desc: 'Transparência, empatia, excelência no atendimento e compromisso com o sonho de cada família que confia na Habitua.' },
          ].map((item, i) => (
            <div key={i} style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: '8px', padding: '32px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%',
                background: '#0A0A0A', color: '#C9A96E',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '20px', fontWeight: '800', marginBottom: '20px',
              }}>
                {i + 1}
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0A0A0A', marginBottom: '10px' }}>{item.title}</h3>
              <p style={{ fontSize: '16px', color: '#1a1a1a', lineHeight: '1.8', fontWeight: '600' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NOSSA EQUIPE */}
      <section style={{ padding: '80px 48px', background: '#fff' }}>
        <div style={{ marginBottom: '48px', textAlign: 'center' }}>
          <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '10px', fontWeight: '800' }}>QUEM CUIDA DE VOCÊ</div>
          <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#0A0A0A' }}>Nossa equipe</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
          {[
            { name: 'Ana Medeiros', role: 'Consultora sênior', init: 'AM' },
            { name: 'Bruno Castro', role: 'Consultor de vendas', init: 'BC' },
            { name: 'Carla Nogueira', role: 'Especialista em financiamento', init: 'CN' },
            { name: 'Diego Ferraz', role: 'Consultor de lançamentos', init: 'DF' },
          ].map((person, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                width: '92px', height: '92px', borderRadius: '50%',
                background: '#0A0A0A', color: '#C9A96E',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '26px', fontWeight: '800', margin: '0 auto 16px',
              }}>
                {person.init}
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0A0A0A', marginBottom: '6px' }}>{person.name}</h3>
              <p style={{ fontSize: '15px', color: '#1a1a1a', fontWeight: '700' }}>{person.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#0A0A0A', padding: '96px 48px', textAlign: 'center' }}>
        <div style={{ fontSize: '13px', letterSpacing: '3px', color: '#C9A96E', marginBottom: '20px', fontWeight: '800' }}>PRONTO PARA MUDAR?</div>
        <h2 style={{ fontSize: '44px', fontWeight: '800', color: '#FFFFFF', marginBottom: '16px', lineHeight: '1.15' }}>
          A vida é feita de mudanças.<br /><span style={{ color: '#C9A96E' }}>A sua começa aqui.</span>
        </h2>
        <p style={{ fontSize: '19px', color: 'rgba(255,255,255,0.9)', marginBottom: '40px', lineHeight: '1.7', fontWeight: '700' }}>
          Fale com um consultor Habitua e dê o primeiro passo.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
          <a href="https://wa.me/5511960237130" target="_blank" rel="noopener noreferrer" style={{ background: '#C9A96E', color: '#0A0A0A', border: 'none', padding: '17px 38px', fontSize: '16px', fontWeight: '800', borderRadius: '4px', cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '1px', textDecoration: 'none', display: 'inline-block' }}>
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
