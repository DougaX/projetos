
# language: pt

Funcionalidade: Compatibilidade e responsividade do EduPlan

  @CT-06
  Esquema do Cenário: Responsividade da página de login
    Dado que o navegador utiliza a resolução "<resolucao>"
    Quando o usuário acessa a página de login
    Então os campos de e-mail e senha devem estar acessíveis
    E o botão "Entrar" deve estar utilizável
    E não deve existir rolagem horizontal indevida
    E deve ser possível realizar o login

    Exemplos:
      | resolucao |
      | 1920x1080 |
      | 768x1024  |
      | 390x844   |


  @CT-07
  Esquema do Cenário: Responsividade da consulta de salas
    Dado que o navegador utiliza a resolução "<resolucao>"
    E o usuário está autenticado
    E existe pelo menos uma sala cadastrada
    Quando acessa a página de salas
    Então a consulta deve retornar sucesso
    E as informações da sala devem estar visíveis
    E os controles principais devem estar acessíveis
    E não deve existir rolagem horizontal indevida
    E deve ser possível acessar os detalhes da sala

    Exemplos:
      | resolucao |
      | 1920x1080 |
      | 768x1024  |
      | 390x844   |


  @CT-08
  Esquema do Cenário: Navegação responsiva
    Dado que o navegador utiliza a resolução "<resolucao>"
    E o usuário está autenticado
    Quando acessa o dashboard
    Então o link "Salas" deve estar acessível
    Quando clica no link "Salas"
    Então deve ser direcionado à página de salas
    E não deve existir rolagem horizontal indevida

    Exemplos:
      | resolucao |
      | 1920x1080 |
      | 768x1024  |
      | 390x844   |
