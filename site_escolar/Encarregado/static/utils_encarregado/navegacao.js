function getParamterByName(nome){
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nome)
}

const btnPaginaAlunosVinculados = document.getElementById('btn-pagina-alunos-vinculados');

if(btnPaginaAlunosVinculados){
    btnPaginaAlunosVinculados.addEventListener('click', () => {
    window.location.href = `/Encarregado/estudantes_vinculados/?id=${getParamterByName('id')}`
})
}

const btnPaginaPresenca = document.getElementById('btn-pagina-presenca');
if(btnPaginaPresenca){
    btnPaginaPresenca.addEventListener('click', () => {
        window.location.href = `/Encarregado/presenca/?id=${getParamterByName('id')}`
    })}

const btnPaginaDashboard = document.getElementById('btn-dashboard')
if(btnPaginaDashboard){
    btnPaginaDashboard.addEventListener('click', () => {
        window.location.href = `/Encarregado/dashboard/?id=${getParamterByName('id')}`
})}

const btnPaginaPerfil = document.getElementById('btn-pagina-perfil');

if(btnPaginaPerfil){
    btnPaginaPerfil.addEventListener('click', () => {
        window.location.href = `/Encarregado/perfil/?id=${getParamterByName('id')}`
    })
}

const btnPaginaMensagens = document.getElementById('btn-pagina-mensagem');

if(btnPaginaMensagens){
    btnPaginaMensagens.addEventListener('click', () => {
        window.location.href = `/Encarregado/mensagens/?id=${getParamterByName('id')}`
    })
}

const btnPaginaDesempenho = document.getElementById('btn-pagina-desempenho');

if(btnPaginaDesempenho){
    btnPaginaDesempenho.addEventListener('click', () => {
        window.location.href = `/Encarregado/desempenho/?id=${getParamterByName('id')}`
    })
}

const btnPaginaFinancas = document.getElementById('btn-pagina-financas');

if(btnPaginaFinancas){
    btnPaginaFinancas.addEventListener('click', () => {
        window.location.href = `/Encarregado/financas/?id=${getParamterByName('id')}`
    })
}



