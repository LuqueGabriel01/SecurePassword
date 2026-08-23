# StrongPassword

Formulario de registro de usuario hecho en TypeScript vanilla con Vite. Valida que la contraseña introducida cumple una serie de reglas de seguridad antes de aceptar el registro.

## Cómo funciona

1. Rellenas el nombre de usuario y la contraseña en el formulario de registro (puedes mostrar u ocultar la contraseña con el icono del ojo).
2. Al pulsar **Register**, la contraseña se valida contra varias reglas: que combine mayúsculas y minúsculas, que contenga números, que contenga algún carácter especial (`@#+_.,-`), que tenga al menos 8 caracteres, que no contenga el nombre de usuario, y que no sea (ni contenga) una contraseña común.
3. Si alguna regla falla, se muestra un aviso de error con el primer motivo encontrado.
4. Si la contraseña cumple todas las reglas, se muestra un aviso de éxito y se resetea el formulario.

Las contraseñas comunes que se comprueban están definidas en `src/main.ts`; el diccionario más amplio de `src/dictionary/commonPassword.ts` está preparado para ampliarlas.

## Cómo arrancarlo

```bash
npm install    # solo si falta node_modules
npm run dev    # arranca el servidor de desarrollo de Vite
```

Abre la URL que muestre la terminal (por defecto `http://localhost:5173`).
