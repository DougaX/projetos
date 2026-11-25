
import { expect } from '@playwright/test';

// Credenciais do usuário de teste
export const email = process.env.EDUPLAN_EMAIL || 'joao@eduplan.com';
export const senha = process.env.EDUPLAN_SENHA || '123456';

// Realizar autenticação no EduPlan
export async function login(page) {

    await page.goto('/login');

    await page.locator('#email').fill(email);
    await page.locator('#password').fill(senha);

    await page.getByRole('button', {
        name: 'Entrar',
        exact: true
    }).click();

    await expect(page).toHaveURL(/\/dashboard$/);

    await expect(
        page.getByRole('button', {
            name: 'Sair',
            exact: true
        })
    ).toBeVisible();
}

// Verificar ausência de rolagem horizontal indevida
export async function semOverflow(page) {

    await expect.poll(() =>
        page.evaluate(() =>
            document.documentElement.scrollWidth - window.innerWidth
        )
    ).toBeLessThanOrEqual(1);
}

// Verificar se o elemento está visível
// e dentro dos limites horizontais da tela
export async function dentroDaTela(locator) {

    await expect(locator).toBeVisible();

    await expect.poll(() =>
        locator.evaluate(elemento => {

            const rect = elemento.getBoundingClientRect();

            return rect.left >= -1 &&
                   rect.right <= window.innerWidth + 1;

        })
    ).toBe(true);
}
