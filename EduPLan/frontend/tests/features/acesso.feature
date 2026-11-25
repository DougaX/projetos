
# language: pt

Funcionalidade: Controle de acesso ao EduPlan

  @CT-04
  Cenário: Acesso sem autenticação
    Dado que o usuário não está autenticado
    Quando tenta acessar diretamente "/dashboard"
    Então deve ter o acesso bloqueado
    E deve ser direcionado para "/login"
    E não deve visualizar o dashboard


  @CT-05
  Cenário: Professor acessando área de coordenador
    Dado que um professor está autenticado
    Quando tenta acessar diretamente "/usuarios"
    Então deve ter o acesso administrativo bloqueado
    E deve ser redirecionado ao dashboard
    E não deve visualizar a opção de gestão de usuários
