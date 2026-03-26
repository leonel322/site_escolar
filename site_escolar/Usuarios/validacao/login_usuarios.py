from Usuarios.banco_dados import encarregado, estudantes, professores
from django.contrib.auth.hashers import make_password

def procurar_usuario_registrado(tipo_usuario: str, email_usuario: str, senha_usuario: str) -> bool:
    
    match tipo_usuario:
        case 'encarregado':
            email_encarregado = encarregado.procurar_dado_encarregado(email_usuario)
            if not email_encarregado:
                return False
            
            senha_encarregado = encarregado.verificar_senha_encarregado(senha_usuario, email_usuario)
            if not senha_encarregado:
                return False
            
            
            
        
    return True

