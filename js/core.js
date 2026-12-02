// ========================================
// ALERTA DE ATUALIZAÇÃO (VIA GITHUB API)
// ========================================

(function verificarAtualizacao() {
    var REPO  = 'Orbetelli/geradordeassinatura';
    var API   = 'https://api.github.com/repos/' + REPO + '/commits?per_page=1';
    var CHAVE = 'mobilemed-ultimo-commit';

    fetch(API)
        .then(function(r) { return r.json(); })
        .then(function(data) {
            if (!data || !data[0]) return;
            var commitAtual = data[0].sha;
            var commitSalvo = localStorage.getItem(CHAVE);
            var msgCommit   = data[0].commit.message.split('\n')[0];
            var dataCommit  = new Date(data[0].commit.author.date).toLocaleDateString('pt-BR');
            if (!commitSalvo) {
                localStorage.setItem(CHAVE, commitAtual);
                return;
            }
            if (commitSalvo !== commitAtual) {
                localStorage.setItem(CHAVE, commitAtual);
                mostrarToastAtualizacao(msgCommit, dataCommit, commitAtual.substring(0, 7));
            }
        })
        .catch(function() {});
})();

// ─── Ícones (traço fino, mesmo estilo do layout) ─────────────────────────────
// Uso: icone('copiar') → '<svg …>'. Usado pelos scripts no lugar dos emojis.
var ICONES = {
    copiar:   'M9 9h13v13H9zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
    ok:       'M20 6L9 17l-5-5',
    erro:     'M18 6L6 18M6 6l12 12',
    alerta:   'M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01',
    rede:     'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
    sistema:  'M3 4h18v12H3zM8 20h8M12 16v4',
    banco:    'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    dicom:    'M22 12h-4l-3 9L9 3l-3 9H2',
    firewall: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    porta:    'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4',
    terminal: 'M4 17l6-6-6-6M12 19h8',
    arquivo:  'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6',
    baixar:   'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
    pessoa:   'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
    telefone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z',
    disco:    'M22 12H2M5.5 5.1L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1zM6 16h.01M10 16h.01',
    nota:     'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
    novidade: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z'
};
function icone(nome, tamanho) {
    var t = tamanho || 16;
    return '<svg class="ic ic-inline" width="' + t + '" height="' + t + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (ICONES[nome] || '') + '"/></svg>';
}

// ─── Utilitário global de escape HTML ────────────────────────────────────────
function escapeHtml(s) {
    if (s == null) return '';
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function mostrarToastAtualizacao(msg, data, hash) {
    var toastAntigo = document.getElementById('updateToast');
    if (toastAntigo) toastAntigo.remove();
    var toast = document.createElement('div');
    toast.id        = 'updateToast';
    toast.className = 'update-toast';
    toast.innerHTML =
        '<span class="update-toast-icon">' + icone('novidade', 20) + '</span>' +
        '<div class="update-toast-body">' +
            '<div class="update-toast-title">Sistema atualizado!</div>' +
            '<div class="update-toast-msg">' + escapeHtml(msg) + '</div>' +
            '<div class="update-toast-commit">' + escapeHtml(data) + ' · ' + escapeHtml(hash) + '</div>' +
        '</div>' +
        '<button class="update-toast-close" onclick="fecharToast()">✕</button>';
    document.body.appendChild(toast);
    requestAnimationFrame(function() {
        requestAnimationFrame(function() { toast.classList.add('show'); });
    });
    setTimeout(function() { fecharToast(); }, 8000);
}

function fecharToast() {
    var toast = document.getElementById('updateToast');
    if (!toast) return;
    toast.classList.remove('show');
    setTimeout(function() { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 400);
}

// ========================================
// ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
// ========================================
// O ícone (lua/sol) troca sozinho pelo CSS conforme a classe "tema-escuro" no <body>.
// Na primeira visita, segue o tema do computador.

function aplicarTema(escuro) {
    document.body.classList.toggle('tema-escuro', escuro);
    document.documentElement.classList.remove('tema-escuro-pre');
    document.querySelectorAll('.tema-toggle').forEach(function(btn) {
        var dica = escuro ? 'Mudar para o tema claro' : 'Mudar para o tema escuro';
        btn.setAttribute('title', dica);
        btn.setAttribute('aria-label', dica);
    });
}

function alternarTema() {
    var escuro = !document.body.classList.contains('tema-escuro');
    aplicarTema(escuro);
    try { localStorage.setItem('mobilemed-tema', escuro ? 'escuro' : 'claro'); } catch (e) {}
}

(function() {
    var salvo = null;
    try { salvo = localStorage.getItem('mobilemed-tema'); } catch (e) {}
    var escuro = salvo ? salvo === 'escuro'
        : !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    aplicarTema(escuro);
})();

// ========================================
// SISTEMA DE ABAS PRINCIPAIS
// ========================================

function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-panel').forEach(function(p) { p.classList.remove('active'); });
    document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
    document.getElementById('tab-' + tabId).classList.add('active');
    if (btn) btn.classList.add('active');
    window.scrollTo(0, 0);
}

// ========================================
// SUB-ABAS DO PAINEL GERAL
// ========================================

function geralSwitchTab(tabId, btn) {
    // Só os painéis/abas de primeiro nível (não mexe nas abas internas da Logo)
    document.querySelectorAll('#tab-geral > .container > .qb-panel').forEach(function(p) { p.classList.remove('active'); });
    document.querySelectorAll('#tab-geral > .container > .qb-tabs > .qb-tab').forEach(function(b) { b.classList.remove('active'); });
    document.getElementById('geral-panel-' + tabId).classList.add('active');
    btn.classList.add('active');
}

// ========================================
// SUB-ABAS DO PAINEL SUPORTE
// ========================================

function suporteSwitchTab(tabId, btn) {
    document.querySelectorAll('#tab-suporte > .container > .qb-panel').forEach(function(p) { p.classList.remove('active'); });
    document.querySelectorAll('#tab-suporte > .container > .qb-tabs > .qb-tab').forEach(function(b) { b.classList.remove('active'); });
    document.getElementById('suporte-panel-' + tabId).classList.add('active');
    btn.classList.add('active');
}

// ========================================
// SUB-ABAS DO PAINEL IMPLANTAÇÃO
// ========================================

function implantacaoSwitchTab(tabId, btn) {
    document.querySelectorAll('#tab-query > .container > .qb-panel').forEach(function(p) { p.classList.remove('active'); });
    document.querySelectorAll('#tab-query > .container > .qb-tabs > .qb-tab').forEach(function(b) { b.classList.remove('active'); });
    document.getElementById('implantacao-panel-' + tabId).classList.add('active');
    btn.classList.add('active');
}

// ========================================
// TOAST GENÉRICO (usado por Query Builder e Implantação)
// ========================================

function qbShowToast(msg) {
    var old = document.getElementById('qbToast');
    if (old) old.remove();
    var t = document.createElement('div');
    t.id = 'qbToast'; t.className = 'qb-toast'; t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function() { requestAnimationFrame(function() { t.classList.add('show'); }); });
    setTimeout(function() {
        t.classList.remove('show');
        setTimeout(function() { if (t.parentNode) t.parentNode.removeChild(t); }, 400);
    }, 2200);
}

// ========================================
// INICIALIZAÇÃO GERAL
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    updateRegisterField(1, 'CRM');
    updateRegisterField(2, 'CRM');
    pwGerarSenhas();
    qbInit();
    storageInit();
    cmdInit();
    planRenderEquips();
    planRenderServidores();
    planRenderUsuarios();
    cechoGerar();
});