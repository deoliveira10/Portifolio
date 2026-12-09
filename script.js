// Ano automático no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Animação suave ao rolar a página
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Dados dos modais técnicos
const projectDetails = {
  cantinhodasi: {
    title: 'Cantinho da Si — Arquitetura da Plataforma',
    description:
      'Desenvolvida para converter seguidores do Instagram (@cantinhodasi7, +110k seguidores) em compradores com o mínimo de atrito no celular, garantindo segurança na entrega dos arquivos digitais.',
    bullets: [
      'Front-end construído em React + Vite + Tailwind CSS com foco em carregamento rápido 4G/5G.',
      'Integração com gateway de pagamento e regra de split automático por venda aprovada.',
      'Links de download temporários para evitar compartilhamento indevido dos e-books.',
      'Layout responsivo pensado prioritariamente para tráfego vindo de links na bio e stories.'
    ]
  },
  agendashow: {
    title: 'AgendaShow — Arquitetura & Evolução SaaS',
    description:
      'Nasceu da minha própria rotina como músico profissional e está sendo estruturado para atender outros cantores e bandas em modelo multiusuário.',
    bullets: [
      'Interface desenvolvida em React e empacotada para Android via Capacitor.',
      'Autenticação e persistência em tempo real com Firebase.',
      'Controle de datas, locais, horários, categorias de evento e lembretes automáticos.',
      'Próxima etapa: isolamento de contas por artista, controle financeiro de cachês e assinatura.'
    ]
  },
  nexus: {
    title: 'Nexus AI — Automação de Atendimento',
    description:
      'Agente inteligente criado para triagem comercial e suporte técnico automatizado 24/7 pelo WhatsApp.',
    bullets: [
      'Integração oficial via API Meta Business (YCloud), evitando bloqueios de número.',
      'Fluxos orquestrados no n8n conectando webhooks, regras de negócio e modelos LLM.',
      'Histórico de sessões armazenado no PostgreSQL para manter contexto entre mensagens.',
      'Modo de simulação interna para validar respostas antes de publicar alterações.'
    ]
  }
};

function openProjectModal(key) {
  const data = projectDetails[key];
  if (!data) return;

  const modalBody = document.getElementById('modalBody');
  modalBody.innerHTML = `
    <h3>${data.title}</h3>
    <p>${data.description}</p>
    <ul>
      ${data.bullets.map(item => `<li>${item}</li>`).join('')}
    </ul>
  `;

  document.getElementById('projectModal').classList.add('active');
}

function closeProjectModal(event, force = false) {
  if (force || event.target.id === 'projectModal') {
    document.getElementById('projectModal').classList.remove('active');
  }
}

// Lightbox para ampliar os prints reais
function openLightbox(src) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxModal').classList.add('active');
}

function closeLightbox() {
  document.getElementById('lightboxModal').classList.remove('active');
}

// Copiar e-mail com feedback visual
function copyEmail() {
  const email = 'valdeir.olliveira@icloud.com';
  navigator.clipboard.writeText(email).then(() => {
    const el = document.getElementById('emailText');
    const original = el.textContent;
    el.textContent = 'E-mail copiado!';
    setTimeout(() => {
      el.textContent = original;
    }, 2000);
  });
}