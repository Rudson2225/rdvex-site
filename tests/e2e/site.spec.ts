import { expect, test } from '@playwright/test';

const sections = ['sobre', 'servicos', 'portfolio', 'faq', 'contato'];

test('renderiza a pagina inicial com H1 e secoes principais', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/RDVEX/);
  await expect(page.locator('h1')).toContainText('Tecnologia para pessoas e empresas');

  for (const id of sections) {
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
});

test('expõe links de WhatsApp e e-mail canonico', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href^="https://wa.me/"]').first()).toHaveAttribute(
    'href',
    /wa\.me\/5521987837387/,
  );
  await expect(page.locator('a[href^="mailto:"]').first()).toHaveAttribute(
    'href',
    'mailto:rdvex.contato@gmail.com',
  );
});
