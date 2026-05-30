# EFF Corretora de Seguros — Site

Site institucional e de geração de leads da **EFF Corretora de Seguros**, uma corretora
com atendimento humanizado para cotação, contratação e acompanhamento de seguros.

## ✨ Funcionalidades

- **Landing page** moderna e responsiva com identidade visual da EFF (verde turquesa).
- **Calculadora de cotação** que gera o lead direto no WhatsApp com os dados preenchidos.
- **Comparativo** "Sem corretora × Com a EFF" e **linha do tempo** do atendimento.
- Páginas dedicadas: Sobre Nós, Seguros, Cotação, Seguro Auto, Residencial, Vida,
  Consórcio, Blog, FAQ e Contato.
- Animações de chegada e ao rolar a página (IntersectionObserver), carrossel de
  depoimentos, FAQ em accordion e cabeçalho adaptável.
- Ícones SVG (sem emojis) e fonte **Sora**.

## 📁 Estrutura

```
index.html            Página inicial (lead machine)
seguros.html          Visão geral dos seguros
cotacao.html          Explicação + simulação de cotação
seguro-auto.html      Seguro Auto, Moto e Barcos
seguro-residencial.html
seguro-vida.html
consorcio.html
sobre-nos.html
blog.html
faq.html
contato.html
styles.css            Estilos
script.js             Interações e animações
components.js         Header/rodapé/WhatsApp compartilhados das subpáginas
favicon.svg           Favicon (logo EFF)
Imagens/              Logo, ícone do WhatsApp e imagens
```

## 🚀 Como rodar localmente

Por ser um site estático, basta servir a pasta. Exemplos:

```bash
# com Node.js
npx serve .

# ou com Python
python -m http.server 5500
```

Depois acesse `http://localhost:5500`.

## 📞 Contato

- Site: https://www.effseguros.com.br
- E-mail: contato@effseguros.com.br
- WhatsApp: (48) 99168-6643
