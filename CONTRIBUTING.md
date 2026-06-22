# Cómo contribuir

1. Creá una rama desde `main`.
2. Hacé cambios pequeños y agregá o actualizá pruebas.
3. Ejecutá `npm run check`.
4. Abrí un pull request explicando qué cambió y por qué.

Usamos nombres descriptivos para los tests y evitamos esperas fijas como
`waitForTimeout`. Playwright ya espera automáticamente por los elementos y las
condiciones más comunes.
