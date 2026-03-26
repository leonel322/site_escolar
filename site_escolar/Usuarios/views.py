from django.shortcuts import render, redirect
from django.http import JsonResponse
from django.urls import reverse
import json
from Usuarios.validacao.login_usuarios import procurar_usuario_registrado
from .validacao.registro_estudante import verificar_dados_estudante_registro
from .validacao.registro_encarregado import verificar_dados_encarregado_registro
from .banco_dados.estudantes import procurar_estudante
from .banco_dados.encarregado import salvar_encarregado
import hashlib
# Create your views here.


def index(request):
    
    return render(request, 'login-registro/login_sign-in.html')

def login_estudante(request):    
    if request.tipo == 'estudante':
        print("Estudante fez login")
        return JsonResponse({"status":"tudo certo"})
    elif request.tipo == 'encarregado':
        return redirect('Encarregado:dashboard')

def dados_login_usuarios(request):
    
    dados_usuario = json.loads(request.body)
    usuario_encontrado = False
    if request.method == 'POST':
        hash_email = hashlib.sha256(dados_usuario['email'].encode()).hexdigest()
        match dados_usuario['tipo_usuario']:
            case 'encarregado':
                usuario_encontrado = procurar_usuario_registrado('encarregado', hash_email, dados_usuario['senha'])
                print(usuario_encontrado)        
     
    if not usuario_encontrado:
        return JsonResponse({'status': 'erro'})
    
    
    return JsonResponse({'status': "ok", 'urls':reverse('Encarregado:dashboard'), 'id': hash_email})


def procurar_estudante_registro(request):
    
    dados_estudante = json.loads(request.body)
    
    
    try:
        num_matricula = int(dados_estudante['num_matricula'])
        dados_verificados = procurar_estudante(num_matricula)
        if dados_verificados is not None:
            curso = str(dados_verificados.id_curso)
            print(curso)
            dados_estudante = {'nome-completo':dados_verificados.nome, 'classe': dados_verificados.classe, 'curso': curso}
    except ValueError:
        dados_verificados = None

    if dados_verificados == None:
        return JsonResponse({'status': "Estudante não encontrado"})
    else:
        return JsonResponse({'status': "tudo certo", 'dados_estudante': dados_estudante})
    
def procurar_professor_registro(request):
    
    dados_professor = json.loads(request.body)
    
    id_professor = dados_professor['id_professor']
    
    dados_professor = None
    
    if dados_professor == None:
        return JsonResponse({'status': "Professor não encontrado"})
    else:
        return JsonResponse({'status': "tudo certo", 'dados_professor': dados_professor})
    
    
def registrar_estudante(request):
    
    dados_estudante = json.loads(request.body)
    
    dados_verificados = verificar_dados_estudante_registro(dados_estudante)
    
    return JsonResponse(dados_verificados)

def registrar_encarregado(request):
    
    dados_encarregado = json.loads(request.body)
    
    dados_verificados = verificar_dados_encarregado_registro(dados_encarregado)
    
    if dados_verificados['status'] != 'ok':
        return JsonResponse(dados_verificados)
    else:
        salvar_encarregado(dados_encarregado)
        return JsonResponse({'status': "ok", 'urls':reverse('Encarregado:dashboard'), 'id': dados_encarregado['email']})


    
    
    
    
    