// ========================================
// LAYOUT — Início, navegação, busca e fixadas
// ========================================
// Depende de: core.js (switchTab, escapeHtml) e storage.js (STORAGE_GRUPOS)

var LAYOUT_ICONES = {
    pen:   'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
    key:   'M15 7a4 4 0 1 1-3.9 5H3v3h3v3h3v-3h2.1A4 4 0 0 1 15 7zM16 10h.01',
    image: 'M3 5h18v14H3zM8.5 9.5h.01M21 15l-5-5L5 19',
    term:  'M4 17l6-6-6-6M12 19h8',
    db:    'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    pulse: 'M22 12h-4l-3 9L9 3l-3 9H2',
    spark: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z',
    scan:  'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M11 17a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM13 16.5l2 2',
    flask: 'M9 3h6M10 3v6L4 19a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 19l-6-10V3M7 14h10',
    code:  'M16 18l6-6-6-6M8 6l-6 6 6 6',
    users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    sheet: 'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18',
    xml:   'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 15l2 2 4-4',
    pin:   'M12 17v5M9 10.8V4h6v6.8l3 3.2H6z',
    plus:  'M12 5v14M5 12h14',
    ext:   'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3'
};

// Todas as ferramentas: tab = id da aba principal (tab-xxx), sub = id da sub-aba
var LAYOUT_FERRAMENTAS = [
    { id: 'assinatura',   tab: 'geral',   sub: 'assinatura',   nome: 'Gerador de Assinatura',   desc: 'Remove o fundo e monta com CRM, CRMV ou CRO', icon: 'pen',   tags: 'assinatura crm crmv cro rqe medico' },
    { id: 'senha',        tab: 'geral',   sub: 'senha',        nome: 'Gerador de Senha',        desc: 'Prefixo Mobile ou Onelaudos',                 icon: 'key',   tags: 'senha password' },
    { id: 'logo',         tab: 'geral',   sub: 'logo',         nome: 'Logo da Unidade',         desc: 'Imagem 200×200 para o painel',                icon: 'image', tags: 'logo unidade imagem' },
    { id: 'comandos',     tab: 'suporte', sub: 'comandos',     nome: 'Comandos',                desc: 'Windows e Linux, por categoria',              icon: 'term',  tags: 'comandos ping porta rede cmd terminal' },
    { id: 'storage',      tab: 'suporte', sub: 'storage',      nome: 'Storage',                 desc: 'Links DCM dos grupos',                        icon: 'db',    tags: 'storage dcm dcm4chee grupo pacs' },
    { id: 'cecho',        tab: 'suporte', sub: 'cecho',        nome: 'C-ECHO',                  desc: 'Teste de conectividade DICOM',                icon: 'pulse', tags: 'cecho echo dicom ae title porta 104' },
    { id: 'ia',           tab: 'suporte', sub: 'ia',           nome: 'Diagnóstico IA',          desc: 'Roteiro de diagnóstico de PACS',              icon: 'spark', tags: 'ia diagnostico chat problema' },
    { id: 'dicom',        tab: 'suporte', sub: 'dicom',        nome: 'DICOM Inspector',         desc: 'Metadados e comparação de .dcm',              icon: 'scan',  tags: 'dicom dcm metadados tags uid' },
    { id: 'dicomcriar',   tab: 'suporte', sub: 'dicomcriar',   nome: 'Gerar DICOM',             desc: 'Arquivo .dcm de teste',                       icon: 'flask', tags: 'dicom gerar teste dcm' },
    { id: 'querybuilder', tab: 'query',   sub: 'querybuilder', nome: 'Query Builder',           desc: 'Queries e strings de conexão',                icon: 'code',  tags: 'query sql banco conexao' },
    { id: 'geradorimp',   tab: 'query',   sub: 'geradorimp',   nome: 'Gerador de Implantação',  desc: 'E-mails e senhas em lote',                    icon: 'users', tags: 'implantacao usuarios lote email senha' },
    { id: 'planilha',     tab: 'query',   sub: 'planilha',     nome: 'Planilha de Implantação', desc: 'Cliente, equipamentos e usuários em .xlsx',   icon: 'sheet', tags: 'planilha excel xlsx implantacao cliente' },
    { id: 'xmlvalidador', tab: 'query',   sub: 'xmlvalidador', nome: 'Validador de XML',        desc: 'Sintaxe e acentuação',                        icon: 'xml',   tags: 'xml validar encoding acento' }
];

var LAYOUT_SECOES = { geral: 'Geral', suporte: 'Suporte', query: 'Implantação' };
var LAYOUT_FIXADAS_PADRAO = ['assinatura', 'comandos', 'cecho', 'planilha'];
var LAYOUT_CHAVE_FIXADAS = 'mobilemed-fixadas';
var layoutFiltro = 'todas';

function layoutSvg(nome, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (LAYOUT_ICONES[nome] || '') + '"/></svg>';
}

function layoutNormalizar(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function layoutFerramenta(id) {
    return LAYOUT_FERRAMENTAS.filter(function(f) { return f.id === id; })[0];
}

// ── Navegação: abre a aba principal e, se houver, a sub-aba ──
function irPara(tab, sub) {
    var btn = document.querySelector('.rail .tab-btn[data-tab="' + tab + '"]');
    switchTab(tab, btn);
    if (sub) {
        var subBtn = document.querySelector('#tab-' + tab + ' .painel-tabs .qb-tab[data-sub="' + sub + '"]');
        if (subBtn) subBtn.click();
    }
}

// ── Caminho (Início › Suporte › Comandos) acompanha a sub-aba aberta ──
document.addEventListener('click', function(e) {
    var btn = e.target.closest ? e.target.closest('.painel-tabs .qb-tab') : null;
    if (!btn) return;
    var painel = btn.closest('.tab-panel');
    var atual = painel ? painel.querySelector('.crumb-atual') : null;
    if (atual) atual.textContent = btn.getAttribute('data-label') || btn.textContent.trim();
});

// ── Fixadas (guardadas no navegador de cada pessoa) ──
function layoutLerFixadas() {
    try {
        var salvo = JSON.parse(localStorage.getItem(LAYOUT_CHAVE_FIXADAS));
        if (Array.isArray(salvo)) return salvo.filter(function(id) { return layoutFerramenta(id); });
    } catch (e) {}
    return LAYOUT_FIXADAS_PADRAO.slice();
}

function layoutSalvarFixadas(lista) {
    try { localStorage.setItem(LAYOUT_CHAVE_FIXADAS, JSON.stringify(lista)); } catch (e) {}
}

function layoutAlternarFixada(id, ev) {
    if (ev) { ev.preventDefault(); ev.stopPropagation(); }
    var lista = layoutLerFixadas();
    var i = lista.indexOf(id);
    if (i === -1) lista.push(id); else lista.splice(i, 1);
    layoutSalvarFixadas(lista);
    layoutRenderFixadas();
    layoutRenderFerramentas();
}

function layoutRenderFixadas() {
    var el = document.getElementById('homeFixadas');
    if (!el) return;
    var html = layoutLerFixadas().map(function(id) {
        var f = layoutFerramenta(id);
        return '<button type="button" class="fixada" onclick="irPara(\'' + f.tab + '\', \'' + f.sub + '\')">' +
            '<span class="fixada-ic">' + layoutSvg(f.icon) + '</span>' +
            '<span class="fixada-txt"><strong>' + escapeHtml(f.nome) + '</strong><span>' + LAYOUT_SECOES[f.tab] + '</span></span>' +
            '</button>';
    }).join('');
    html += '<button type="button" class="fixada-nova" onclick="layoutMostrarComoFixar()">' + layoutSvg('plus') + 'Fixar ferramenta</button>';
    el.innerHTML = html;
}

function layoutMostrarComoFixar() {
    var todas = document.getElementById('homeTodas');
    if (todas) todas.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof qbShowToast === 'function') qbShowToast('Clique no alfinete de uma ferramenta para fixar');
}

// ── Todas as ferramentas, com filtro por seção ──
function layoutRenderFerramentas() {
    var el = document.getElementById('homeFerramentas');
    if (!el) return;
    var fixadas = layoutLerFixadas();
    el.innerHTML = LAYOUT_FERRAMENTAS.filter(function(f) {
        return layoutFiltro === 'todas' || f.tab === layoutFiltro;
    }).map(function(f) {
        var fixada = fixadas.indexOf(f.id) !== -1;
        return '<div class="ferramenta sec-' + f.tab + '">' +
            '<button type="button" class="ferramenta-abrir" onclick="irPara(\'' + f.tab + '\', \'' + f.sub + '\')">' +
                '<span class="ferramenta-ic">' + layoutSvg(f.icon) + '</span>' +
                '<span class="ferramenta-txt"><strong>' + escapeHtml(f.nome) + '</strong>' +
                '<span>' + escapeHtml(f.desc) + '</span>' +
                '<span class="ferramenta-tag">' + LAYOUT_SECOES[f.tab] + '</span></span>' +
            '</button>' +
            '<button type="button" class="ferramenta-pin' + (fixada ? ' ativo' : '') + '" onclick="layoutAlternarFixada(\'' + f.id + '\', event)" ' +
                'aria-pressed="' + fixada + '" title="' + (fixada ? 'Desafixar' : 'Fixar no Início') + '" aria-label="' + (fixada ? 'Desafixar ' : 'Fixar ') + escapeHtml(f.nome) + '">' + layoutSvg('pin') + '</button>' +
        '</div>';
    }).join('');
}

function layoutIniciarFiltro() {
    var wrap = document.getElementById('homeFiltro');
    if (!wrap) return;
    wrap.querySelectorAll('button').forEach(function(btn) {
        var f = btn.getAttribute('data-filtro');
        var n = f === 'todas' ? LAYOUT_FERRAMENTAS.length : LAYOUT_FERRAMENTAS.filter(function(x) { return x.tab === f; }).length;
        btn.querySelector('span').textContent = n;
        btn.addEventListener('click', function() {
            layoutFiltro = f;
            wrap.querySelectorAll('button').forEach(function(b) { b.classList.toggle('active', b === btn); });
            layoutRenderFerramentas();
        });
    });
}

// ── Storages no rodapé do Início (vem do storage.js) ──
function layoutRenderStorages() {
    var el = document.getElementById('homeStorages');
    if (!el || typeof STORAGE_GRUPOS === 'undefined') return;
    el.innerHTML = STORAGE_GRUPOS.map(function(g) {
        return '<a href="' + escapeHtml(g.link) + '" target="_blank" rel="noopener" title="' + escapeHtml(g.obs || g.link) + '">' +
            escapeHtml(g.nome) + layoutSvg('ext') + '</a>';
    }).join('');
}

// ── Busca do Início: ferramentas + storages ──
function layoutBuscar(q) {
    var res = document.getElementById('homeResultados');
    if (!res) return;
    var termo = layoutNormalizar(q).trim();
    if (!termo) { res.hidden = true; res.innerHTML = ''; return; }

    var itens = [];
    LAYOUT_FERRAMENTAS.forEach(function(f) {
        if (layoutNormalizar(f.nome + ' ' + f.desc + ' ' + f.tags).indexOf(termo) !== -1) {
            itens.push('<button type="button" class="resultado" onclick="layoutFecharBusca(); irPara(\'' + f.tab + '\', \'' + f.sub + '\')">' +
                layoutSvg(f.icon) + '<span><strong>' + escapeHtml(f.nome) + '</strong><small>' + LAYOUT_SECOES[f.tab] + ' · ' + escapeHtml(f.desc) + '</small></span></button>');
        }
    });
    if (typeof STORAGE_GRUPOS !== 'undefined') {
        STORAGE_GRUPOS.forEach(function(g) {
            if (layoutNormalizar(g.nome + ' ' + (g.obs || '')).indexOf(termo) !== -1) {
                itens.push('<a class="resultado" href="' + escapeHtml(g.link) + '" target="_blank" rel="noopener">' +
                    layoutSvg('db') + '<span><strong>' + escapeHtml(g.nome) + '</strong><small>Storage · abrir DCM</small></span></a>');
            }
        });
    }
    res.innerHTML = itens.length ? itens.join('') : '<div class="resultado-vazio">Nada encontrado para “' + escapeHtml(q) + '”.</div>';
    res.hidden = false;
}

function layoutFecharBusca() {
    var inp = document.getElementById('homeBusca');
    var res = document.getElementById('homeResultados');
    if (inp) inp.value = '';
    if (res) { res.hidden = true; res.innerHTML = ''; }
}

function layoutIniciarBusca() {
    var inp = document.getElementById('homeBusca');
    if (!inp) return;
    inp.addEventListener('input', function() { layoutBuscar(inp.value); });
    inp.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') { layoutFecharBusca(); inp.blur(); }
        if (e.key === 'Enter') {
            var primeiro = document.querySelector('#homeResultados .resultado');
            if (primeiro) primeiro.click();
        }
    });
    document.addEventListener('click', function(e) {
        if (!e.target.closest || !e.target.closest('.home-busca-wrap')) {
            var res = document.getElementById('homeResultados');
            if (res) res.hidden = true;
        }
    });
    // Atalho "/" abre a busca do Início (fora de campos de texto)
    document.addEventListener('keydown', function(e) {
        if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
        var tag = (document.activeElement && document.activeElement.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (document.activeElement && document.activeElement.isContentEditable)) return;
        e.preventDefault();
        irPara('inicio');
        inp.focus();
    });
}

function layoutRenderData() {
    var el = document.getElementById('homeData');
    if (!el) return;
    var txt = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    el.textContent = txt.charAt(0).toUpperCase() + txt.slice(1);
}

document.addEventListener('DOMContentLoaded', function() {
    layoutRenderData();
    layoutIniciarFiltro();
    layoutRenderFixadas();
    layoutRenderFerramentas();
    layoutRenderStorages();
    layoutIniciarBusca();
});