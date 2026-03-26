import {inportaDadosEncarregado, enviarNovosDados} from "../api/api_encarregado.js"
import {preencherDadoUnicoEncarregado} from "../utils_encarregado/mensagens.js"

let dadosPerfil = {
    nome: "Bri",
    email: "Bri.Kissoki@gmail.com",
    telefone: "+244 945 198 571",
    bi: "001234567LA032",
    endereco: "Rua das Acácias, nº 45, Luanda",
    fotoUrl: "", // ← substituir pela URL real
    statusConta: "Ativa",
    verificada: true,
};

let email_encarregado = "";

let alunosVinculados = [
    { nome: "João Satindo", classe: "13ª Classe", foto: "" },
    { nome: "Paulo Satindo", classe: "12ª Classe", foto: "" }
];
 
// ────────────────────────────────────────────────
// Estado
// ────────────────────────────────────────────────
let editMode = false;

// ────────────────────────────────────────────────
// Funções de renderização
// ────────────────────────────────────────────────
function getParamterByName(nome){
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nome)
}


let dadosEncarregado = ''
async function carregarDados(){
    dadosEncarregado = await inportaDadosEncarregado(getParamterByName('id'));
    console.log(dadosEncarregado)
    dadosPerfil.bi = dadosEncarregado['dados_encarregado']['BI-encarregado'];
    dadosPerfil.email = dadosEncarregado['dados_encarregado']['email-encarregado'];
    dadosPerfil.endereco = '';
    dadosPerfil.telefone = dadosEncarregado['dados_encarregado']['telefone-encarregado'];
    dadosPerfil.nome = dadosEncarregado['dados_encarregado']['nome-encarregado'];
    dadosPerfil.verificada = dadosEncarregado['dados_encarregado']['conta-verificada'];
    dadosPerfil.statusConta = dadosEncarregado['dados_encarregado']['conta-ativa']

    preencherDadoUnicoEncarregado('nome-encarregado', dadosEncarregado['dados_encarregado']['nome-encarregado']);
    renderizarDadosPessoais();
    renderizarPerfilCard();
}

function renderizarPerfilCard() {
    const card = document.getElementById('perfil-card');
    if (!card) return;

    card.innerHTML = `
        <div class="relative w-32 h-32 mx-auto mb-4">
            <img src="${dadosPerfil.fotoUrl}" alt="Foto de Perfil" class="w-full h-full rounded-full object-cover border-4 border-white shadow-md">
            <button type="button" class="absolute bottom-1 right-1 bg-brand-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-brand-700 transition-colors shadow-sm" title="Alterar foto" id="btn-alterar-foto">
                <i data-lucide="pencil" class="w-4 h-4"></i>
            </button>
        </div>
        <h2 class="text-xl font-bold text-gray-900">${dadosPerfil.nome}</h2>
        <p class="text-sm text-gray-500 mt-1">Encarregado</p>
        <div class="mt-4 flex justify-center gap-2">
            <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">${dadosPerfil.statusConta}</span>
            <span class="px-3 py-1 bg-blue-100 text-brand-700 rounded-full text-xs font-semibold">${dadosPerfil.verificada}</span>
        </div>
    `;
    lucide.createIcons(); // recria ícones após inserir
}

function renderizarDadosPessoais() {
    const container = document.getElementById('dados-pessoais-form');
    if (!container) return;

    container.innerHTML = `
        <div class="space-y-2">
            <label class="text-sm font-medium text-gray-700">Nome Completo</label>
            <input type="text" value="${dadosPerfil.nome}" class="form-input w-full p-3 rounded-lg bg-gray-50 text-gray-600" disabled id="input-name">
        </div>
        <div class="space-y-2">
            <label class="text-sm font-medium text-gray-700">Email</label>
            <input type="email" value="${dadosPerfil.email}" class="form-input w-full p-3 rounded-lg bg-gray-50 text-gray-600" disabled id="input-email">
            <p class="text-xs text-gray-400 mt-1 flex items-center gap-1"><i data-lucide="lock" class="w-4 h-4"></i> Este campo não pode ser alterado</p>
        </div>
        <div class="space-y-2">
            <label class="text-sm font-medium text-gray-700">Telefone</label>
            <input type="tel" value="${dadosPerfil.telefone}" class="form-input w-full p-3 rounded-lg bg-gray-50 text-gray-600" disabled id="input-phone">
        </div>
        <div class="space-y-2">
            <label class="text-sm font-medium text-gray-700">BI / Documento</label>
            <input type="text" value="${dadosPerfil.bi}" class="form-input w-full p-3 rounded-lg bg-gray-50 text-gray-600" disabled id="input-bi">
            <p class="text-xs text-gray-400 mt-1 flex items-center gap-1"><i data-lucide="lock" class="w-4 h-4"></i> Este campo não pode ser alterado</p>
        </div>
        <div class="space-y-2 md:col-span-2">
            <label class="text-sm font-medium text-gray-700">Endereço</label>
            <input type="text" value="${dadosPerfil.endereco}" class="form-input w-full p-3 rounded-lg bg-gray-50 text-gray-600" disabled id="input-address">
        </div>
    `;
    lucide.createIcons();
}

function renderizarAlunosVinculados() {
    const container = document.getElementById('alunos-vinculados-list');
    if (!container) return;

    container.innerHTML = alunosVinculados.map(aluno => `
        <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-brand-300 transition-colors">
            <div class="flex items-center gap-3">
                <img src="${aluno.foto}" class="w-10 h-10 rounded-full" alt=" ${aluno.nome}">
                <div>
                    <p class="font-bold text-sm text-gray-900">${aluno.nome}</p>
                    <p class="text-xs text-gray-500">${aluno.classe}</p>
                </div>
            </div>
            <button type="button" class="text-gray-400 hover:text-brand-600">
                <i data-lucide="arrow-right" class="w-5 h-5"></i>
            </button>
        </div>
    `).join('');
    lucide.createIcons();
}

function renderizarAbaSeguranca() {
    const container = document.getElementById('tab-security');
     // evita re-render desnecessário

    container.innerHTML = `
        <div class="p-6 border-b border-gray-100">
            <h3 class="text-lg font-bold text-gray-800">Segurança da Conta</h3>
            <p class="text-sm text-gray-500">Gerencie sua senha e métodos de autenticação.</p>
        </div>

        <div class="p-6 space-y-8">
            <!-- Alterar Senha -->
            <div>
                <h4 class="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <div class="p-1 bg-brand-100 rounded text-brand-600"><i data-lucide="key" class="w-5 h-5"></i></div>
                    Alterar Palavra-passe
                </h4>
                <div class="grid gap-4 max-w-lg">
                    <input type="password" placeholder="Senha Atual" class="form-input w-full p-3 rounded-lg border-gray-300">
                    <div class="grid grid-cols-2 gap-4">
                        <input type="password" placeholder="Nova Senha" class="form-input w-full p-3 rounded-lg border-gray-300">
                        <input type="password" placeholder="Confirmar Senha" class="form-input w-full p-3 rounded-lg border-gray-300">
                    </div>
                    <div class="flex justify-end">
                        <button type="button" class="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-900 transition-colors">Atualizar Senha</button>
                    </div>
                </div>
            </div>

            <hr class="border-gray-100">

            <!-- 2FA -->
            <div class="flex items-center justify-between">
                <div>
                    <h4 class="text-sm font-bold text-gray-800">Autenticação de Dois Fatores (2FA)</h4>
                    <p class="text-xs text-gray-500 mt-1 max-w-md">Adicione uma camada extra de segurança. Enviaremos um código SMS para login em novos dispositivos.</p>
                </div>
                <div class="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                    <input type="checkbox" id="toggle-2fa" class="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-gray-300 transition-all duration-300"/>
                    <label for="toggle-2fa" class="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer transition-colors duration-300"></label>
                </div>
            </div>

            <hr class="border-gray-100">

            <!-- Sessões Ativas -->
            <div>
                <h4 class="text-sm font-bold text-gray-800 mb-4">Sessões Ativas</h4>
                <div class="space-y-3">
                    <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div class="flex items-center gap-3">
                            <i data-lucide="laptop" class="w-8 h-8 text-gray-400"></i>
                            <div>
                                <p class="text-sm font-bold text-gray-900">Windows PC - Chrome</p>
                                <p class="text-xs text-green-600 flex items-center gap-1"><span class="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Ativo agora • Luanda, AO</p>
                            </div>
                        </div>
                    </div>
                    <!-- mais sessões podem vir do backend -->
                </div>
            </div>
        </div>
    `;
    lucide.createIcons();
}

function renderizarAbaPreferencias() {
    const container = document.getElementById('tab-preferences');
   

    container.innerHTML = `
        <div class="p-6 border-b border-gray-100">
            <h3 class="text-lg font-bold text-gray-800">Preferências de Notificação</h3>
            <p class="text-sm text-gray-500">Escolha como e quando deseja ser contactado.</p>
        </div>

        <div class="p-6">
            <div class="space-y-6">
                <div>
                    <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Académico & Presença</h4>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm font-medium text-gray-900">Novas Notas Lançadas</p>
                                <p class="text-xs text-gray-500">Receber alerta quando um professor publicar notas.</p>
                            </div>
                            <input type="checkbox" checked class="w-5 h-5 text-brand-600 rounded focus:ring-brand-500 border-gray-300">
                        </div>
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm font-medium text-gray-900">Ausência Registrada</p>
                                <p class="text-xs text-gray-500">Notificar imediatamente se o aluno faltar.</p>
                            </div>
                            <input type="checkbox" checked class="w-5 h-5 text-brand-600 rounded focus:ring-brand-500 border-gray-300">
                        </div>
                    </div>
                </div>

                <hr class="border-gray-100">

                <div>
                    <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Financeiro</h4>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm font-medium text-gray-900">Lembrete de Pagamento</p>
                                <p class="text-xs text-gray-500">Alertar 3 dias antes do vencimento da propina.</p>
                            </div>
                            <input type="checkbox" checked class="w-5 h-5 text-brand-600 rounded focus:ring-brand-500 border-gray-300">
                        </div>
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm font-medium text-gray-900">Recibos Emitidos</p>
                                <p class="text-xs text-gray-500">Enviar recibo por email automaticamente.</p>
                            </div>
                            <input type="checkbox" class="w-5 h-5 text-brand-600 rounded focus:ring-brand-500 border-gray-300">
                        </div>
                    </div>
                </div>
            </div>

            <div class="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                <button type="button" class="bg-brand-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-brand-700 transition-colors">Salvar Preferências</button>
            </div>
        </div>
    `;
    lucide.createIcons();
}

// ────────────────────────────────────────────────
// Controle de Tabs
// ────────────────────────────────────────────────
function ativarTab(tabId) {
    document.querySelectorAll('.profile-tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));

    const btn = document.querySelector(`[data-tab="${tabId}"]`);
    if (btn) btn.classList.add('active');

    const tab = document.getElementById(`tab-${tabId}`);
    if (tab) {
        tab.classList.add('active');
        // Renderiza conteúdo específico quando a aba é ativada
        if (tabId === 'security') renderizarAbaSeguranca();
        if (tabId === 'preferences') renderizarAbaPreferencias();
    }
}

// ────────────────────────────────────────────────
// Modo de edição
// ────────────────────────────────────────────────
function entrarModoEdicao() {
    
    editMode = true;
    document.querySelectorAll('#dados-pessoais-form input:not([readonly])').forEach(input => {
        if (input.id !== 'input-bi' && input.id !== 'input-email') { // protege BI e email
            input.disabled = false;
            input.classList.remove('bg-gray-50');
            input.classList.add('bg-white');
        }
    });
    document.getElementById('edit-actions').style.display = 'none';
    document.getElementById('save-actions').classList.remove('hidden');
    //document.getElementById().classList.remove('hidden')
}

function sairModoEdicao() {
    editMode = false;
    document.querySelectorAll('#dados-pessoais-form input').forEach(input => {
        input.disabled = true;
        input.classList.add('bg-gray-50');
        input.classList.remove('bg-white');
    });
    document.getElementById('edit-actions').style.display = 'block';
    document.getElementById('save-actions').classList.add('hidden');
}

// ────────────────────────────────────────────────
// Inicialização
// ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    renderizarPerfilCard();
    renderizarDadosPessoais();
    renderizarAlunosVinculados();

    // Tabs
    document.querySelectorAll('[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            ativarTab(tabId);
        });
    });

    // Botões de edição
    document.getElementById('btn-editar-perfil').addEventListener('click', entrarModoEdicao);
    document.getElementById('btn-cancelar').addEventListener('click', sairModoEdicao);


    document.getElementById('btn-salvar').addEventListener('click', () => {
        const spinner = document.getElementById('save-spinner');
        const btn = document.getElementById('btn-salvar');
        if (!spinner || !btn) return;

        spinner.classList.remove('hidden');
        btn.disabled = true;

        setTimeout(() => {
            spinner.classList.add('hidden');
            btn.disabled = false;
            sairModoEdicao();
            salvarNovosDadosEncarregado();
            alert('Perfil atualizado com sucesso!');
        }, 1400);
    });

    // Logout
    document.getElementById('btn-logout')?.addEventListener('click', () => {
        if (confirm('Deseja realmente terminar a sessão?')) {
            // aqui vai o logout real
            window.location.href = '/logout/';
        }
    });

    // Tab inicial
    ativarTab('personal');
});

async function salvarNovosDadosEncarregado(){

    const novoNome = document.getElementById('input-name').value;
    const novoTelefone = document.getElementById('input-phone').value;
    const novoEmail = document.getElementById('input-email').value;
    const novoEndereco = document.getElementById('input-address').value;

    const tudoCerto = await enviarNovosDados({
        'nome': novoNome,
        'telefone': novoTelefone,
        'email': novoEmail,
        'endereco': novoEndereco
    }) 

    console.log(tudoCerto)

}
carregarDados();