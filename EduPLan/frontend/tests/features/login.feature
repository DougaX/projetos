
# language: pt

Funcionalidade: Autenticação no EduPlan

  @CT-01
  Cenário: Login com credenciais válidas
    Dado que o usuário possui uma conta ativa no EduPlan
    E está na página de login
    Quando informa um e-mail válido
    E informa a senha correta
    E clica no botão "Entrar"
    Então deve ser autenticado com sucesso
    E deve ser direcionado ao dashboard


  @CT-02
  Cenário: Login com senha incorreta
    Dado que o usuário está na página de login
    Quando informa um e-mail cadastrado
    E informa uma senha incorreta
    E clica no botão "Entrar"
    Então deve visualizar "Email ou senha invalidos"
    E deve permanecer na página de login
    E não deve receber acesso ao sistema


  @CT-03
  Esquema do Cenário: Validação de campos obrigatórios
    Dado que o usuário está na página de login
    Quando informa o e-mail "<email>"
    E informa a senha "<senha>"
    E tenta enviar o formulário
    Então o formulário deve impedir o envio
    E os campos obrigatórios vazios devem ser inválidos
    E deve permanecer na página de login

    Exemplos:
      | email  | senha  |
      | vazio  | vazia  |
      | válido | vazia  |
      | vazio  | válida |
