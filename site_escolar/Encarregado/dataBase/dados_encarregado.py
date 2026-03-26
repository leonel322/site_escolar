from Usuarios.models import encarregado, aluno, AlunoEncarregado, Nota, presenca, Notificacao, Usuarios, HistoricoPagamento, Disciplina
from Usuarios.validacao.utils import verificar_nome_usuario, verificar_email_usuario, verificar_numero_telefone_usuario

def carregar_dados_encarrgado(email_encarregado: str) -> dict[str, str] | None:

    try:
        dados_encarregado = encarregado.objects.get(email = email_encarregado['email_encarregado'])
        print(dados_encarregado.id_usuario)
    except encarregado.DoesNotExist:
        print("erro")
        return None
    except KeyError:
        return None

    return dados_encarregado

def carregar_dados_basico_estudante(id_encarregado)-> list[dict] | None:
    try:
        dados_estudantes_encontrados = aluno.objects.filter(alunoencarregado__id_encarregado = id_encarregado['id-encarregado'])
    except aluno.DoesNotExist:
        return None
    except KeyError:
        return None
    dados_estudante = []
    for dados_filtrados in dados_estudantes_encontrados:
        
        dados_estudante.append({
                                'nome': dados_filtrados.nome,
                                'id_aluno': dados_filtrados.id,
                                'status': 'ativo' if dados_filtrados.conta_criada == 'S' else 'inativo',
                                'classe': dados_filtrados.classe,
                                'turma': dados_filtrados.turma,
        })
    
    return dados_estudante

def carregar_notas_aluno(id_encarregados: list) -> dict | None:
    
    notas_estudante = {}
    try:
        notas_aluno = Nota.objects.filter(id_aluno__alunoencarregado__id_encarregado = id_encarregados)

        dados = list(notas_aluno.values(
            'id',
            'nota_professor',
            'nota_avaliacao',
            'nota_Trimestre',
            'id_aluno',
            'id_disciplina',
        ))
        notas_estudante['notas'] = dados
        notas_estudante['status'] = 'ok'
        
    except Nota.DoesNotExist or ValueError:
        notas_estudante['status'] = 'erro'


    
    return notas_estudante

def carregar_presenca_estudante(id_encarregado):

    presenca_estudante = {}
    try:
        presenca_total = presenca.objects.filter(id_aluno__alunoencarregado__id_encarregado = id_encarregado)

        dados = list(presenca_total.values(
            'id',
            'status',
            'id_aluno',
            'id_disciplina__nome',
            'id_trimestre',
            'data',
            'motivo',
            'tempo'
        ))
        presenca_estudante['status'] = 'ok'
        presenca_estudante['presenca'] = dados
        
    except presenca.DoesNotExist or ValueError:
        presenca_estudante['status'] = 'erro'
    
    #print(presenca_estudante)
    return presenca_estudante

def carregar_notifcacoes_aluno_encarregado(id_encarregado):

    try:
        alunos = aluno.objects.filter(alunoencarregado__id_encarregado = id_encarregado)
        dados = []

        for a in alunos:
            usuarios = a.id_usuario

            notificacoes = Notificacao.objects.filter(notificacaousuario__id_usuario = usuarios)

            for n in notificacoes:
                dados.append({
                    'id_aluno': a.id,
                    'nome':a.nome,
                    'mensagem': n.mensagem,
                    'status': n.status,
                    'data': n.data.strftime("%d/%m/%Y"),
                    'mensagem_lida': n.mensagem_lida
                })

        todas_notificacoes = {'notificacao': dados}
        todas_notificacoes['status'] = 'erro'
    except Notificacao.DoesNotExist:
        todas_notificacoes = {'status': 'erro'}

    return todas_notificacoes

def carregar_historico_pagamento(id_encarregado):
    
    try:
        alunos = aluno.objects.filter(alunoencarregado__id_encarregado = id_encarregado)
        dados = []
        for a in alunos:
            id_alunos = a.id

            historico = HistoricoPagamento.objects.filter(id_aluno = id_alunos)

            for h in historico:
                dados.append({
                    'status': h.status,
                    'data': h.data,
                    'mensagem': h.mensagem,
                    'valor': h.valor,
                    'nome':a.nome,
                    'id_aluno': a.id
                })


        historico_completo = {'historico': dados}
        historico_completo['status'] = 'ok'
    except aluno.DoesNotExist or HistoricoPagamento.DoesNotExist:
        historico_completo = {'status': 'erro'}

    return historico_completo

def carregar_disciplinas(id_encarregado):
    
    try:
        pass
    except aluno.DoesNotExist or Disciplina:
        disciplinas = {'status': 'erro'}

    return disciplinas

def verificar_novos_dados_encarregado(dados_ecarregado):

    print(dados_ecarregado)
    
    #