from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='home'),
    path('receber-dados-login-usuarios/', views.dados_login_usuarios),
    path('procurar-aluno-database-registro/', views.procurar_estudante_registro),
    path('procurar-professor-database-registro/', views.procurar_professor_registro),
    path('registrar-estudante/', views.registrar_estudante),
    path('registrar-encarregado/', views.registrar_encarregado),
    
]

