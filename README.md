# EduPlan — Sistema de Gestão e Agendamento de Salas

Projeto acadêmico do curso de Sistemas para Internet. O EduPlan auxilia na organização de espaços de uso compartilhado em instituições de ensino, permitindo consultar salas e equipamentos, solicitar reservas e acompanhar a análise dos agendamentos.

**Autor:** Vinícius Borges Duarte

## Funcionalidades

### Professor

- Realizar login e logout.
- Consultar o dashboard e visualizar os próprios agendamentos.
- Consultar salas, capacidade, descrição e equipamentos associados.
- Solicitar uma reserva, informando sala, data, horário inicial e final, motivo e justificativa (estes dois últimos são opcionais).
- Acompanhar o status da reserva: pendente, aprovada ou reprovada.
- Cancelar agendamentos pendentes pela interface.

### Coordenador

- Acessar o dashboard com indicadores de salas, agendamentos e solicitações pendentes.
- Cadastrar, consultar, editar e excluir salas, equipamentos e usuários (CRUD).
- Associar equipamentos às salas e alterar seu status (disponível, indisponível ou em manutenção).
- Consultar agendamentos e solicitações dos usuários.
- Aprovar ou reprovar solicitações; a reprovação exige justificativa.
- Solicitar agendamentos e utilizar as funcionalidades compartilhadas do sistema.

O backend verifica conflitos de horário na criação de reservas para uma mesma sala e data, desconsiderando agendamentos reprovados. A criação de uma reserva gera automaticamente uma solicitação pendente.

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Frontend | React 19, JavaScript, Vite 7, React Router 7 |
| Comunicação | Axios, API REST, JSON, async/await e Promises |
| Estado e autenticação | React Hooks, Context API e localStorage |
| Estilização | CSS, Sass (SCSS), Styled Components e inline styles |
| Backend | PHP, Laravel 12, Laravel Sanctum, Eloquent ORM |
| Banco de dados | MySQL, migrations e seeders |
| Testes (opcionais) | Playwright Test e documentação de cenários em Gherkin |

## Estrutura do projeto

O repositório pode conter outros exercícios da disciplina. A aplicação está na pasta `EduPLan`:

```text
EduPLan/
├── backend/
│   ├── app/
│   │   ├── Http/Controllers/
│   │   ├── Http/Requests/
│   │   ├── Http/Resources/
│   │   └── Models/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/api.php
│   ├── composer.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── data/
    │   ├── pages/
    │   ├── services/
    │   ├── styles/
    │   ├── App.jsx
    │   └── main.jsx
    ├── tests/
    ├── playwright.config.js
    ├── package.json
    └── README.md
```

O frontend consome a API Laravel por meio do arquivo `frontend/src/services/api.js`. O backend valida as requisições, executa as regras de negócio e acessa o MySQL.

## Instalação e execução local

### 1. Pré-requisitos

Instale e disponibilize no PATH:

- [Git](https://git-scm.com/) (se utilizar o repositório).
- [Node.js](https://nodejs.org/) **22.12 ou superior** (recomendação compatível com o Vite do projeto) e npm.
- [PHP](https://www.php.net/) **8.4**. Embora o `composer.json` declare PHP 8.2+, o `composer.lock` desta versão inclui dependências Symfony que exigem PHP 8.4 ou superior.
- [Composer](https://getcomposer.org/) 2.x.
- [MySQL](https://dev.mysql.com/downloads/mysql/) instalado e em execução.

No PHP, habilite `pdo_mysql`, `mbstring`, `openssl`, `fileinfo`, `curl`, `dom`, `xml` e `xmlwriter`, além das extensões padrão exigidas pelo Laravel/Composer. A extensão `zip` é recomendada para instalar dependências.

Verifique os comandos no terminal:

```bash
php -v
composer --version
node -v
npm -v
```

### 2. Obter o projeto

Acesse o repositório privado compartilhado pelo autor no GitHub e faça o clone pelo botão **Code**, ou extraia o ZIP fornecido. No caso de um repositório privado, é necessário ter acesso autorizado.

Abra a pasta `EduPLan` no VS Code. Os próximos comandos assumem que o terminal começa nessa pasta. Se a pasta extraída tiver um nome diferente, ajuste apenas o caminho.

### 3. Criar o banco de dados

Com o MySQL em execução, abra o cliente MySQL, MySQL Workbench ou phpMyAdmin e crie uma base vazia:

```sql
CREATE DATABASE eduplan CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Use uma base exclusiva para esta avaliação, sem dados importantes. As migrations criarão as tabelas automaticamente.

### 4. Configurar e iniciar o backend

No primeiro terminal, a partir de `EduPLan`:

```bash
cd backend
composer install
```

Crie o arquivo `.env` copiando o `.env.example`. Se já existir um `.env` de outra máquina, revise suas configurações locais em vez de reutilizar credenciais ou chaves antigas.

No Windows (PowerShell), se o arquivo ainda não existir:

```powershell
Copy-Item .env.example .env
```

No Linux/macOS, se o arquivo ainda não existir:

```bash
cp .env.example .env
```

Edite o `.env` e configure os seguintes valores (substitua o usuário e a senha pelos dados do seu MySQL):

```dotenv
APP_NAME=EduPlan
APP_ENV=local
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=eduplan
DB_USERNAME=root
DB_PASSWORD=
```

O campo `DB_PASSWORD` vazio é apenas um exemplo para ambientes locais sem senha; preencha-o conforme a configuração do seu MySQL. Mantenha as demais opções do `.env.example`.

Em uma instalação nova, execute:

```bash
php artisan key:generate
php artisan config:clear
php artisan migrate --seed
php artisan serve --host=127.0.0.1 --port=8000
```

As migrations criam as tabelas e os seeders inserem três usuários, cinco salas e nove equipamentos de demonstração. Os seeders foram preparados para um banco novo; não execute `db:seed` repetidamente sobre a mesma base, pois podem ocorrer duplicidades ou conflitos de identificadores.

Mantenha esse terminal aberto. A API estará em:

- API: `http://127.0.0.1:8000/api`
- Verificação rápida: `http://127.0.0.1:8000/api/salas` (deve retornar JSON com as salas cadastradas).

### 5. Instalar e iniciar o frontend

Abra outro terminal na pasta `EduPLan`:

```bash
cd frontend
npm ci
npm run dev -- --host localhost --port 5173 --strictPort
```

O comando `npm ci` instala as versões registradas no `package-lock.json`. O Playwright é uma dependência de desenvolvimento, mas não é necessário instalar seus navegadores para utilizar o sistema.

Abra no navegador:

**http://localhost:5173**

Mantenha o frontend, o backend e o MySQL em execução. A URL da API está definida em `frontend/src/services/api.js`, e o CORS permite o frontend nas origens `http://localhost:5173` e `http://127.0.0.1:5173`. Caso altere portas ou endereços, revise essas configurações.

## Contas para demonstração

As contas abaixo são criadas pelo `UserSeeder.php` exclusivamente para avaliação local:

| Perfil | E-mail | Senha |
|---|---|---|
| Coordenador | `coordenador@eduplan.com` | `123456` |
| Professor | `joao@eduplan.com` | `123456` |
| Professora | `maria@eduplan.com` | `123456` |

Não utilize essas credenciais em produção.

## Roteiro para avaliação

1. Entre como professor e consulte as salas e seus detalhes.
2. Abra **Agendamentos** pelo menu, solicite uma sala em uma data futura, com horários válidos, e confira o status pendente.
3. Saia e entre como coordenador.
4. Abra **Solicitações**, encontre a reserva e aprove-a ou reprove-a (com justificativa, em caso de reprovação).
5. Entre novamente como professor para acompanhar o resultado.
6. Como coordenador, acesse **Salas**, **Itens** e **Usuários** para experimentar os três CRUDs. Para exclusões, crie registros de demonstração específicos, sem apagar os dados iniciais.
7. Faça logout e tente acessar `/dashboard` diretamente para observar o redirecionamento para o login.

## Principais rotas do frontend

| Rota | Acesso pela interface | Finalidade |
|---|---|---|
| `/login` | Público | Entrar no sistema |
| `/registro` | Público | Registro de coordenador na interface atual |
| `/dashboard` | Autenticado | Indicadores do sistema |
| `/salas` | Autenticado | Consulta e gestão de salas conforme o perfil |
| `/salas/:id` | Autenticado | Detalhes de uma sala |
| `/agendamentos` | Autenticado | Solicitar e acompanhar reservas |
| `/solicitacoes` | Coordenador | Aprovar e reprovar solicitações |
| `/usuarios` | Coordenador | Gerenciar usuários |
| `/itens` | Coordenador | Gerenciar equipamentos |

## Conceitos de frontend aplicados

| Conceito | Localização (a partir de `frontend/src/`) |
|---|---|
| Hooks (`useState`, `useEffect`) | `pages/Login/Login.jsx`, `pages/Salas/Salas.jsx`, `pages/SalaDetalhe/SalaDetalhe.jsx` |
| React Router, rotas aninhadas e Outlet | `App.jsx` |
| Parâmetros de rota (`useParams`) | `pages/SalaDetalhe/SalaDetalhe.jsx` |
| Context API e hook `useAuth` | `context/AuthContext.jsx` |
| Rotas privadas e redirecionamento | `components/PrivateRoute/PrivateRoute.jsx` |
| Inline styles | `components/Footer/Footer.jsx` |
| Sass, variáveis e mixins | `pages/Login/Login.scss`, `styles/_variables.scss`, `styles/_mixins.scss` |
| Styled Components | `components/Header/Header.jsx` |
| Axios e interceptor | `services/api.js` |
| Promises e `Promise.all` | `pages/Dashboard/Dashboard.jsx` |
| CRUD | `pages/Salas/Salas.jsx`, `pages/Itens/Itens.jsx`, `pages/Usuarios/Usuarios.jsx` |

A autenticação atual utiliza tokens pessoais do Laravel Sanctum, armazenados no `localStorage` e enviados no cabeçalho `Authorization: Bearer` pelo interceptor do Axios. Não utiliza autenticação por cookies HTTP Only. A Context API compartilha as informações de autenticação e as rotas privadas controlam o acesso na interface.

## API — principais recursos

Todos os caminhos abaixo utilizam o prefixo `/api`.

| Recurso | Endpoints principais |
|---|---|
| Autenticação | `POST /login`, `POST /register`, `GET /me`, `POST /logout` |
| Salas | `GET /salas`, `GET /salas/{id}`, `POST /salas`, `PUT /salas/{id}`, `DELETE /salas/{id}` |
| Equipamentos | `GET /itens`, `GET /itens/{id}`, `POST /itens`, `PUT /itens/{id}`, `DELETE /itens/{id}` |
| Usuários | `GET /users`, `POST /users`, `PUT /users/{id}`, `DELETE /users/{id}` |
| Agendamentos | `GET /agendamentos`, `POST /agendamentos`, `PUT /agendamentos/{id}`, `DELETE /agendamentos/{id}` |
| Solicitações | `GET /solicitacoes`, `POST /solicitacoes/{id}/aprovar`, `POST /solicitacoes/{id}/reprovar` |

Login, registro e leitura de salas/equipamentos são públicos na API; os demais endpoints utilizam o middleware `auth:sanctum`. A aplicação é um protótipo acadêmico e a autorização de todas as operações no servidor ainda precisa de revisão.

## Testes automatizados (opcional)

Com o banco inicializado e os dois servidores em execução, abra outro terminal na pasta `frontend`:

```bash
npx playwright install chromium
npx playwright test
npx playwright show-report
```

Os testes cobrem login, restrição de acesso e responsividade em diferentes dimensões de tela. Os cenários Gherkin ficam em `tests/features/` e servem como documentação; os testes executáveis são os arquivos `.spec.js`. O relatório HTML e as evidências são gerados em `playwright-report/` e `test-results/`.

## Solução de problemas

| Problema | Verificação |
|---|---|
| `could not find driver` | Habilite a extensão `pdo_mysql` no PHP utilizado pelo terminal. |
| Erro de conexão com MySQL | Confirme se o serviço está iniciado, a base existe e os dados do `.env` estão corretos. |
| Composer informa versão incompatível | Verifique se o PHP do terminal é 8.4 e execute `composer install` novamente. |
| `No application encryption key has been specified` | Em instalação nova, execute `php artisan key:generate`. |
| Erro de rede ou CORS | Confirme o backend na porta 8000 e o frontend na porta 5173. |
| Login não funciona com contas de demonstração | Confirme se `php artisan migrate --seed` foi executado com sucesso na base configurada. |
| Atalho de novo agendamento no dashboard não abre o formulário | Utilize a página **Agendamentos** no menu; o atalho aponta para uma rota ainda não definida. |

## Estado atual e limitações

O EduPlan é uma aplicação acadêmica em desenvolvimento. A versão atual não oferece upload de imagens; possui estilos em CSS, Sass e Styled Components, e a autenticação por cookies HTTP Only ainda não foi implementada. A responsividade em telas pequenas e a autorização no backend são pontos de melhoria. O projeto não deve ser utilizado em produção sem essas revisões.
