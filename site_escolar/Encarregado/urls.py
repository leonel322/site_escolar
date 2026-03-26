from django.urls import path
from . import views

app_name = 'Encarregado'


urlpatterns = [
    path('dashboard/', views.dashboard, name='dashboard'),
    path('presenca/',views.presenca),
    path('perfil/', views.perfil),
    path('mensagens/', views.mensagem),
    path('desempenho/', views.desempenho),
    path('financas/', views.financas),
    path('inporta-dados-encarregado/', views.inporta_dados_encarregado, name='inporta-dados-encarregado'),
    path('inporta-dados-estudante/', views.inporta_dados_estudante),
    path('inporta-notas-estudante/', views.inporta_notas_estudante),
    path('inportar-presencas-estudante/', views.inportar_presencas_estudante),
    path('inporta-notificacao/', views.inportar_notificacoes),
    path('inporta-historico/', views.inportar_historico_pagamento),
    path('inporta-disciplinas/', views.inportar_disciplinas_estudante), 
    path('estudantes_vinculados/', views.estudantes_vinculados),
    path('novos-dados-encarregado/', views.novosDadosEncarregado),
    

]
