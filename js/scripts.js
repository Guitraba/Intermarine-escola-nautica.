// ============================================================
// FUNCIONALIDADE 1: MODO CLARO / ESCURO
// ============================================================

const toggleBtn = document.getElementById('theme-toggle');

function applyTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  toggleBtn.textContent = theme === 'dark' ? '☀️ Modo Claro' : '🌙 Modo Escuro';
}

const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

toggleBtn.addEventListener('click', () => {
  const current = document.body.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});


// ============================================================
// FUNCIONALIDADE 2: SIMULAÇÃO DE ORÇAMENTO
// ============================================================

const cursos = [
  { id: 'arrais',    nome: 'Arrais-amador',              preco: 1800 },
  { id: 'motonauta', nome: 'Motonauta',                  preco: 1500 },
  { id: 'combo',     nome: 'Arrais-amador + Motonauta',  preco: 2900 },
];

function renderOrcamento() {
  const container = document.getElementById('orcamento-container');
  if (!container) return;

  container.innerHTML = `
    <div class="orcamento-box">
      <h2>Simule seu Orçamento</h2>
      <p class="orcamento-sub">Selecione os cursos de interesse e veja o valor estimado.</p>

      <div class="orcamento-cursos" id="orcamento-lista">
        ${cursos.map(c => `
          <label class="orcamento-item" id="label-${c.id}">
            <input type="checkbox" class="curso-check" value="${c.preco}" data-nome="${c.nome}" onchange="calcularTotal()">
            <span class="curso-nome">${c.nome}</span>
            <span class="curso-preco">R$ ${c.preco.toLocaleString('pt-BR')}</span>
          </label>
        `).join('')}
      </div>

      <div class="orcamento-resultado" id="orcamento-resultado">
        <span>Selecione ao menos um curso para ver o total.</span>
      </div>

      <button class="btn-limpar" onclick="limparOrcamento()">Limpar seleção</button>
    </div>
  `;
}

function calcularTotal() {
  const checks = document.querySelectorAll('.curso-check:checked');
  const resultado = document.getElementById('orcamento-resultado');

  document.querySelectorAll('.orcamento-item').forEach(label => {
    const cb = label.querySelector('input');
    label.classList.toggle('selecionado', cb.checked);
  });

  if (checks.length === 0) {
    resultado.innerHTML = '<span>Selecione ao menos um curso para ver o total.</span>';
    return;
  }

  let total = 0;
  let itens = [];
  checks.forEach(cb => {
    total += parseFloat(cb.value);
    itens.push(cb.dataset.nome);
  });

  resultado.innerHTML = `
    <div class="resultado-itens">
      ${itens.map(i => `<span class="resultado-tag">✓ ${i}</span>`).join('')}
    </div>
    <div class="resultado-total">
      Total estimado: <strong>R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong>
    </div>
    <p class="resultado-obs">* Valores sujeitos a alteração. Entre em contato para confirmar.</p>
  `;
}

function limparOrcamento() {
  document.querySelectorAll('.curso-check').forEach(cb => cb.checked = false);
  document.querySelectorAll('.orcamento-item').forEach(label => label.classList.remove('selecionado'));
  const resultado = document.getElementById('orcamento-resultado');
  resultado.innerHTML = '<span>Selecione ao menos um curso para ver o total.</span>';
}

document.addEventListener('DOMContentLoaded', () => {
  renderOrcamento();
});
