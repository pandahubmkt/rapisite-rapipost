import Image from "next/image";

export default function Home() {
  const whatsappLink = "https://wa.me/5532998214116?text=Olá Filipe, vim pelo site e quero saber mais sobre a RapiPost";

  return (
    <>
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo">
            <Image src="/logo.jpg" alt="RapiPost Logo" width={32} height={32} />
            RapiPost
          </div>
          <ul className="nav-links">
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#diferenciais">Diferenciais</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Começar Agora
          </a>
        </div>
      </nav>

      <section className="hero section">
        <div className="container">
          <h1>Posts Profissionais em <span style={{color: 'var(--primary)'}}>Segundos</span> com IA</h1>
          <p>
            Diga adeus às horas perdidas no Canva. Nossa plataforma cria posts e carrosséis 
            estratégicos para o seu Instagram de forma 100% automatizada.
          </p>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '15px 40px', fontSize: '1.1rem' }}>
              Assinar a plataforma
            </a>
            <a href="#servicos" className="btn-outline" style={{ padding: '15px 40px', fontSize: '1.1rem' }}>
              Ver como funciona
            </a>
          </div>
        </div>
      </section>

      <section id="servicos" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Nossas Soluções Inteligentes</h2>
            <p>Transformamos sua estratégia de conteúdo com o poder da Inteligência Artificial.</p>
          </div>
          <div className="grid">
            <div className="card">
              <span className="feature-icon">🖼️</span>
              <h3>Posts Estáticos</h3>
              <p>Geração instantânea de imagens e legendas otimizadas para engajamento no feed do Instagram.</p>
            </div>
            <div className="card">
              <span className="feature-icon">🎠</span>
              <h3>Carrosséis com IA</h3>
              <p>Criamos sequências narrativas persuasivas que mantêm seu seguidor deslizando e aprendendo.</p>
            </div>
            <div className="card">
              <span className="feature-icon">🤖</span>
              <h3>IA Estratégica</h3>
              <p>Nossa IA não apenas cria, ela analisa seu nicho para sugerir os melhores temas e formatos.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="diferenciais" className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px', alignItems: 'center' }}>
            <div style={{ background: 'var(--bg-section)', padding: '50px', borderRadius: '20px', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
               <div style={{ fontSize: '100px' }}>🚀</div>
            </div>
            <div>
              <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Por que escolher a RapiPost?</h2>
              <div className="diff-list">
                <div className="diff-item">
                  <i className="fas fa-check-circle"></i>
                  <div>
                    <strong>Automação Completa:</strong> Esqueça o trabalho manual. Da ideia ao design final em um clique.
                  </div>
                </div>
                <div className="diff-item">
                  <i className="fas fa-check-circle"></i>
                  <div>
                    <strong>Design de Alta Conversão:</strong> Nossos templates são validados para converter seguidores em clientes.
                  </div>
                </div>
                <div className="diff-item">
                  <i className="fas fa-check-circle"></i>
                  <div>
                    <strong>Otimização de Tempo:</strong> Recupere até 10 horas semanais que seriam gastas na criação de conteúdo.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="section section-alt">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 40px' }}>
            <h2>Pronto para escalar seu Instagram?</h2>
            <p style={{ marginBottom: '30px' }}>
              Entre em contato agora e descubra como a RapiPost pode transformar sua presença digital.
            </p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '18px 45px', fontSize: '1.2rem' }}>
              Falar com o Time no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="logo">
              <Image src="/logo.jpg" alt="RapiPost Logo" width={24} height={24} />
              RapiPost
            </div>
            <div style={{ display: 'flex', gap: '20px' }}>
              <a href="#" style={{ color: 'var(--text-secondary)' }}><i className="fab fa-instagram"></i></a>
              <a href="#" style={{ color: 'var(--text-secondary)' }}><i className="fab fa-linkedin"></i></a>
              <a href="#" style={{ color: 'var(--text-secondary)' }}><i className="fab fa-github"></i></a>
            </div>
          </div>
          <p className="copyright">
            &copy; {new Date().getFullYear()} RapiPost. Todos os direitos reservados.
          </p>
          <div className="rapisite-credit">
            Created by <a href="https://rapisite.com.br" target="_blank" rel="noopener noreferrer">RapiSite</a>
          </div>
        </div>
      </footer>

      <a href={whatsappLink} className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
        <i className="fab fa-whatsapp"></i>
      </a>
    </>
  );
}
