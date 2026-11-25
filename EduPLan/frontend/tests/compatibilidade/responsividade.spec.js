
import { test, expect } from '@playwright/test';

import {
    login,
    email,
    senha,
    semOverflow,
    dentroDaTela
} from '../helpers.js';


// Configurações de resolução
const dispositivos = [
    {
        nome: 'Desktop',
        width: 1920,
        height: 1080
    },
    {
        nome: 'Tablet',
        width: 768,
        height: 1024
    },
    {
        nome: 'Smartphone',
        width: 390,
        height: 844
    }
];


// Executar os mesmos testes em cada resolução
for (const dispositivo of dispositivos) {

    test.describe(
        `${dispositivo.nome} - ${dispositivo.width}x${dispositivo.height}`,
        () => {

            test.use({
                viewport: {
                    width: dispositivo.width,
                    height: dispositivo.height
                }
            });


            // CT-06 - Responsividade do login
            test('CT-06 - Responsividade do login', async ({ page }) => {

                // Dado que o navegador utiliza a resolução definida
                // Quando acessa a página de login
                await page.goto('/login');

                const campoEmail = page.locator('#email');
                const campoSenha = page.locator('#password');

                const botaoEntrar = page.getByRole('button', {
                    name: 'Entrar',
                    exact: true
                });

                // Então os elementos devem estar acessíveis
                await dentroDaTela(campoEmail);
                await dentroDaTela(campoSenha);
                await dentroDaTela(botaoEntrar);

                // E não deve existir rolagem horizontal indevida
                await semOverflow(page);

                // E deve ser possível realizar o login
                await campoEmail.fill(email);
                await campoSenha.fill(senha);
                await botaoEntrar.click();

                await expect(page).toHaveURL(/\/dashboard$/);
            });


            // CT-07 - Responsividade da consulta de salas
            test('CT-07 - Consulta de salas responsiva', async ({ page }) => {

                // Dado que o usuário está autenticado
                await login(page);

                // Monitorar a requisição de consulta de salas
                const resposta = page.waitForResponse(res =>

                    new URL(res.url()).pathname.endsWith('/api/salas') &&
                    res.request().method() === 'GET'
                );

                // Quando acessa a página de salas
                await page.goto('/salas');

                // Então a consulta deve retornar sucesso
                expect((await resposta).ok()).toBeTruthy();

                await expect(
                    page.getByRole('heading', {
                        name: 'Salas',
                        exact: true
                    })
                ).toBeVisible();

                // Verificar a primeira sala cadastrada
                const sala = page.locator('.sala-card').first();

                await dentroDaTela(sala);

                const linkSala = sala.getByRole('link').first();

                await dentroDaTela(linkSala);

                // Verificar informações da sala
                await expect(
                    sala.getByText(/Capacidade:/)
                ).toBeVisible();

                // Verificar rolagem horizontal
                await semOverflow(page);

                // Verificar se é possível abrir os detalhes
                await linkSala.click();

                await expect(page).toHaveURL(/\/salas\/[^/]+$/);
            });


            // CT-08 - Navegação responsiva
            test('CT-08 - Navegação responsiva', async ({ page }) => {

                // Dado que o usuário está autenticado
                await login(page);

                // Quando visualiza o menu de navegação
                const linkSalas = page
                    .getByRole('navigation')
                    .getByRole('link', {
                        name: 'Salas',
                        exact: true
                    });

                // Então o link deve estar acessível
                await dentroDaTela(linkSalas);

                await semOverflow(page);

                // Quando clica no link Salas
                await linkSalas.click();

                // Então deve navegar corretamente
                await expect(page).toHaveURL(/\/salas$/);

                await expect(
                    page.getByRole('heading', {
                        name: 'Salas',
                        exact: true
                    })
                ).toBeVisible();

                // E não deve existir rolagem horizontal indevida
                await semOverflow(page);
            });
        }
    );
}
