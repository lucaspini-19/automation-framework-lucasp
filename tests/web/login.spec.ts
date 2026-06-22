import { test } from '@playwright/test';
import { env } from '../../src/config/env';
import { InventoryPage } from '../../src/pages/inventory.page';
import { LoginPage } from '../../src/pages/login.page';

test.describe('Inicio de sesión', () => {
  test('permite ingresar con credenciales válidas', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await test.step('Abrir la página de login', async () => {
      await loginPage.open();
    });

    await test.step('Ingresar credenciales válidas', async () => {
      await loginPage.login(env.standardUser, env.standardPassword);
    });

    await test.step('Verificar que se muestra el inventario', async () => {
      await inventoryPage.expectLoaded();
    });
  });

  test('muestra un error con credenciales inválidas', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login('usuario_invalido', 'clave_invalida');
    await loginPage.expectError('Username and password do not match');
  });
});
