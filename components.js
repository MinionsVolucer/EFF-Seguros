/* ===================== HEADER / FOOTER COMPARTILHADOS =====================
   Injeta o cabeçalho, rodapé e botão flutuante do WhatsApp nas subpáginas,
   mantendo tudo consistente com a home. Use nas páginas internas:
   <div id="header-mount"></div> ... <div id="footer-mount"></div>
   <script src="components.js"></script> <script src="script.js"></script>
============================================================================ */
(function () {
  const WPP = 'https://api.whatsapp.com/send?phone=5548991686643&text=Ol%C3%A1%2C%20estou%20no%20site%20da%20EFF%2C%20pode%20me%20ajudar%3F';
  const active = document.body.dataset.page || '';
  const isActive = (p) => (p === active ? ' class="active"' : '');

  const HEADER = `
  <header class="site-header" id="header">
    <div class="container header-inner">
      <a href="index.html" class="brand" aria-label="EFF Seguros">
        <span class="logo-mark"></span>
        <span class="brand-text">EFF<small>SEGUROS</small></span>
      </a>
      <nav class="nav" id="nav">
        <a href="sobre-nos.html"${isActive('sobre')}>Sobre nós</a>
        <a href="seguros.html"${isActive('seguros')}>Seguros</a>
        <a href="cotacao.html"${isActive('cotacao')}>Cotação</a>
        <a href="blog.html"${isActive('blog')}>Blog</a>
        <a href="faq.html"${isActive('faq')}>FAQ</a>
        <a href="contato.html"${isActive('contato')}>Contato</a>
      </nav>
      <a href="${WPP}" target="_blank" rel="noopener" class="btn btn-primary btn-sm header-cta">Falar conosco</a>
      <button class="nav-toggle" id="navToggle" aria-label="Abrir menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>`;

  const FOOTER = `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="brand brand--light">
          <span class="logo-mark logo-mark--light"></span>
          <span class="brand-text">EFF<small>SEGUROS</small></span>
        </a>
        <p>Corretora de seguros com atendimento humanizado para cotação, contratação e acompanhamento dos seus seguros.</p>
        <div class="socials">
          <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
          <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
          <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Empresa</h4>
        <a href="sobre-nos.html">Sobre Nós</a>
        <a href="seguros.html">Seguros</a>
        <a href="cotacao.html">Cotação</a>
        <a href="blog.html">Blog</a>
        <a href="faq.html">FAQ</a>
        <a href="contato.html">Contato</a>
      </div>
      <div class="footer-col">
        <h4>Soluções</h4>
        <a href="seguro-auto.html">Seguro Auto</a>
        <a href="seguro-vida.html">Seguro de Vida</a>
        <a href="seguro-residencial.html">Seguro Residencial</a>
        <a href="consorcio.html">Consórcio</a>
      </div>
      <div class="footer-col">
        <h4>Contato</h4>
        <a href="${WPP}" target="_blank" rel="noopener">WhatsApp: (48) 99168-6643</a>
        <a href="mailto:contato@effseguros.com.br">contato@effseguros.com.br</a>
        <a href="https://www.effseguros.com.br" target="_blank" rel="noopener">www.effseguros.com.br</a>
        <a href="#">Atendemos todo o país</a>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <p>© 2026 EFF Corretora de Seguros. Todos os direitos reservados.</p>
        <div class="footer-legal">
          <a href="#">Política de Privacidade</a>
          <a href="#">Política de Cookies</a>
          <a href="#">Termos de Uso</a>
        </div>
      </div>
    </div>
  </footer>`;

  const WPP_FLOAT = `
  <a href="${WPP}" target="_blank" rel="noopener" class="wpp-float" aria-label="Falar no WhatsApp">
    <img src="Imagens/whatsapp.png" alt="WhatsApp" />
    <span class="wpp-pulse"></span>
  </a>`;

  const h = document.getElementById('header-mount');
  const f = document.getElementById('footer-mount');
  if (h) h.outerHTML = HEADER;
  if (f) f.outerHTML = FOOTER;
  document.body.insertAdjacentHTML('beforeend', WPP_FLOAT);
})();
