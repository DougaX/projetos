
import { test, expect } from '@playwright/test';
import { login, email, senha } from '../helpers.js';

test.describe('Testes funcionais - Autenticação', () => {

    // CT-01 - Login com credenciais válidas
    test('CT-01 - Login com credenciais válidas', async ({ page }) => {

        // Dado que o usuário possui credenciais válidas
        // Quando realiza o login
        await login(page);

        // Então deve visualizar o dashboard
        await expect(
            page.getByRole('heading', {
                name: /Bem-vindo/
            })
        ).toBeVisible();
    });


    // CT-02 - Login com senha incorreta
    test('CT-02 - Login com senha incorreta', async ({ page }) => {

        // Dado que o usuário está na página de login
        await page.goto('/login');

        // Quando informa uma senha incorreta
        await page.locator('#email').fill(email);
        await page.locator('#password').fill(senha + '-incorreta');

        await page.getByRole('button', {
            name: 'Entrar',
            exact: true
        }).click();

        // Então deve visualizar uma mensagem de erro
        await expect(
            page.getByText('Email ou senha invalidos', {
                exact: true
            })
        ).toBeVisible();

        // E deve permanecer na página de login
        await expect(page).toHaveURL(/\/login$/);

        // E não deve possuir acesso ao sistema
        await expect(
            page.getByRole('button', { name: 'Sair' })
        ).toHaveCount(0);
    });


    // Dados utilizados no CT-03
    const cenarios = [
        {
            nome: 'E-mail e senha vazios',
            emailTeste: '',
            senhaTeste: ''
        },
        {
            nome: 'Somente senha vazia',
            emailTeste: email,
            senhaTeste: ''
        },
        {
            nome: 'Somente e-mail vazio',
            emailTeste: '',
            senhaTeste: senha
        }
    ];


    // CT-03 - Validação dos campos obrigatórios
    for (const cenario of cenarios) {

        test(`CT-03 - ${cenario.nome}`, async ({ page }) => {

            // Dado que o usuário está na página de login
            await page.goto('/login');

            // Quando preenche os campos conforme o cenário
            await page.locator('#email').fill(cenario.emailTeste);
            await page.locator('#password').fill(cenario.senhaTeste);

            const requisicoes = [];

            // Monitorar tentativas de autenticação
            page.on('request', requisicao => {

                if (
                    requisicao.method() === 'POST' &&
                    new URL(requisicao.url()).pathname.endsWith('/login')
                ) {
                    requisicoes.push(requisicao);
                }
            });

            await page.getByRole('button', {
                name: 'Entrar',
                exact: true
            }).click();

            // Então os campos vazios devem ser inválidos
            const quantidadeInvalida =
                Number(!cenario.emailTeste) +
                Number(!cenario.senhaTeste);

            await expect(
                page.locator('form input:invalid')
            ).toHaveCount(quantidadeInvalida);

            // E deve permanecer na página de login
            await expect(page).toHaveURL(/\/login$/);

            // E não deve enviar a requisição de autenticação
            expect(requisicoes).toHaveLength(0);
        });
    }
});
