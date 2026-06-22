# Automation Framework Lucas P

Framework de automation testing construido con **Playwright** y **TypeScript**.
Comienza con pruebas web y ya incluye una base pequeña para pruebas de API.

## Qué incluye

- Pruebas web en Chromium.
- Ejemplo de Page Object Model para separar interacción y escenarios.
- Ejemplo de prueba de API.
- Reporte HTML, captura, video y trace para investigar fallos.
- Type checking y linting.
- Ejecución automática en GitHub Actions.

## Requisitos

- Node.js 22 o superior.
- npm.

## Primeros pasos

```bash
npm install
npx playwright install chromium
npm test
```

Podés copiar `.env.example` como `.env` para cambiar URLs o credenciales. El
archivo `.env` no se sube al repositorio.

## Comandos útiles

| Comando | Uso |
| --- | --- |
| `npm test` | Ejecuta todas las pruebas |
| `npm run test:web` | Ejecuta solo pruebas web |
| `npm run test:api` | Ejecuta solo pruebas de API |
| `npm run test:headed` | Muestra el navegador durante la ejecución |
| `npm run test:ui` | Abre la interfaz visual de Playwright |
| `npm run report` | Abre el último reporte HTML |
| `npm run check` | Valida tipos, estilo y pruebas |

## Estructura

```text
src/
  config/       Configuración y variables de entorno
  pages/        Page Objects de la aplicación web
tests/
  web/          Escenarios web
  api/          Escenarios de API
.github/
  workflows/    Integración continua
```

## Idea importante

Un framework no es solamente una colección de helpers. Es un conjunto de
decisiones que hace que los tests sean legibles, confiables y fáciles de
mantener. Esta base se mantuvo intencionalmente pequeña: crecerá cuando aparezca
una necesidad concreta.

## Próximos pasos posibles

- Fixtures para usuarios y estados reutilizables.
- Datos de prueba tipados.
- Autenticación persistida para escenarios que no prueben el login.
- Capa de clientes para APIs más grandes.
- Ejecución en múltiples navegadores y ambientes.

## Licencia

[MIT](LICENSE)
