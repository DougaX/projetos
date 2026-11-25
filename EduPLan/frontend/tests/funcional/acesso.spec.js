
import { test, expect } from '@playwright/test';
import { login } from '../helpers.js';

test.describe('Testes funcionais - Controle de acesso', () => {

    // CT-04 - Acesso sem autenticação
    test('CT-04 - Acesso sem autenticação', async ({ page }) => {

        // Dado que o usuário não está autenticado
        // Quando tenta acessar uma página protegida
        await page.goto('/dashboard');

        // Então deve ser direcionado ao login
        await expect(page).toHaveURL(/\/login$/);

        await expect(
            page.locator('#email')
        ).toBeVisible();

        // E não deve visualizar o dashboard
        await expect(
            page.getByRole('heading', {
                name: /Bem-vindo/
            })
        ).toHaveCount(0);
    });


    // CT-05 - Controle de acesso por perfil
    test('CT-05 - Professor acessando área de coordenador', async ({ page }) => {

        // Dado que um professor está autenticado
        await login(page);

        // Confirmar o perfil do usuário
        await expect(
            page.locator('header').getByText('professor', {
                exact: true
            })
        ).toBeVisible();

        // Quando tenta acessar a gestão de usuários
        await page.goto('/usuarios');

        // Então deve ser redirecionado ao dashboard
        await expect(page).toHaveURL(/\/dashboard$/);

        await expect(
            page.getByRole('heading', {
                name: /Bem-vindo/
            })
        ).toBeVisible();

        // E não deve visualizar a opção administrativa
        await expect(
            page.getByRole('link', {
                name: 'Usuarios',
                exact: true
            })
        ).toHaveCount(0);
    });
});
