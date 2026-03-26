from django.shortcuts import render, redirect
from django.http import JsonResponse
from django.shortcuts import redirect
import json
from .dataBase.dados_encarregado import verificar_novos_dados_encarregado, carregar_disciplinas, carregar_historico_pagamento, carregar_notifcacoes_aluno_encarregado, carregar_dados_encarrgado, carregar_dados_basico_estudante, carregar_notas_aluno, carregar_presenca_estudante

def dashboard(request):    
    
    return render(request, 'dashboard/dashboard.html')

def estudantes_vinculados(request):

    return render(request, 'estudantes_vinculados/estudantes_vinculados.html')

def presenca(request):

    return render(request, 'presenca/presenca.html')

def perfil(request):

    return render(request, 'perfil/perfil.html')

def mensagem(request):

    return render(request, 'mensagens/mensagens.html') 

def desempenho(request):

    return render(request, 'desempenho/desempenho.html')

def financas(request):

    return render(request, 'financas/financas.html')

def inporta_dados_encarregado(request):

    id_encarregado = json.loads(request.body)

    dados_completos_encarregado = carregar_dados_encarrgado(id_encarregado)
    
    if dados_completos_encarregado is None:
         return JsonResponse({'status': 'erro'})
    
    email = str(dados_completos_encarregado.id_usuario)
    dados_filtrados_encarregado = {'nome-encarregado': dados_completos_encarregado.nome,
                                   'id-encarregado': dados_completos_encarregado.id,
                                   'email-encarregado': email,
                                   'BI-encarregado': dados_completos_encarregado.BI,
                                   'telefone-encarregado': dados_completos_encarregado.telefone,
                                   'conta-ativa': 'Ativa' if dados_completos_encarregado.conta_ativa else 'Inativa',
                                   'conta-verificada': 'Verificada' if dados_completos_encarregado.conta_verificada == 'S' else 'Não verificada'
    }                               

    
    return JsonResponse({'status': 'ok', 'dados_encarregado': dados_filtrados_encarregado})    
   
def inporta_dados_estudante(request):

    id_estudante = json.loads(request.body)

    dados_basicos_estudante = carregar_dados_basico_estudante(id_estudante)
    dados_completos_estudante = {'basico': dados_basicos_estudante}
    if dados_completos_estudante is None:
        return JsonResponse({'status': 'ok'})
    
    return JsonResponse({'status': 'ok', 'dados_estudante': dados_completos_estudante})

def inporta_notas_estudante(request):

    id_encarregado= json.loads(request.body)
    dados_notas_estudante = carregar_notas_aluno(id_encarregado)

    
    if dados_notas_estudante['status'] != 'ok':
        return JsonResponse({'status': 'erro'})
    
    return JsonResponse({'status': 'ok', 'notas_estudante': dados_notas_estudante})

def inportar_presencas_estudante(request):

    id_estudante = json.loads(request.body)


    dados_presenca_estudante = carregar_presenca_estudante(id_estudante)

    if dados_presenca_estudante['status'] != 'ok':
        return JsonResponse(dados_presenca_estudante)
    return JsonResponse({'status':'ok', 'presenca_estudante': dados_presenca_estudante})

def  inportar_notificacoes(request):

    id_encarregado = json.loads(request.body) 
    dados_encarregado = carregar_notifcacoes_aluno_encarregado(id_encarregado)

    return JsonResponse(dados_encarregado)

def inportar_historico_pagamento(request):

    id_encarregado = json.loads(request.body)
    
    historico_pagamento = carregar_historico_pagamento(id_encarregado)
    
    return JsonResponse(historico_pagamento)

def inportar_disciplinas_estudante(request):

    id_encarregado = json.loads(request.body)

    disciplinas = carregar_disciplinas(id_encarregado)

    return JsonResponse(disciplinas)


def novosDadosEncarregado(request):

    dados_encarregado = json.loads(request.body)
    print(dados_encarregado)

    verificar_novos_dados_encarregado(dados_encarregado) 
    return JsonResponse({'status': 'erro'})