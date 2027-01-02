# Las travesuras de Beto

## Proyecto

Este repositorio contiene el tema de WordPress de **Las travesuras de Beto**. Es una base limpia; no presupongas contenido, marca, paleta, tipografías, páginas ni funcionalidades hasta que se definan para el proyecto.

## Tecnologías y estructura

- WordPress con PHP; la configuración general del tema vive en `functions.php`.
- TailPress aporta la integración de assets y Vite.
- Tailwind CSS v4 se compila con Vite.
- Edita estilos en `resources/css/` y JavaScript en `resources/js/`.
- `dist/` contiene archivos generados por `pnpm build`; no edites esos archivos manualmente.
- `theme.json` contiene los ajustes globales de WordPress.

## Reglas de trabajo

- Mantén el código y los textos nuevos en español, salvo que el contexto pida otro idioma.
- Usa el dominio de traducción `travesuras-de-beto` para textos del tema.
- Conserva la compatibilidad con las APIs y convenciones de WordPress.
- En PHP, protege los archivos ejecutables con `defined( 'ABSPATH' ) || exit;` y escapa los valores al imprimirlos.
- Mantén `functions.php` limitado a la configuración del tema y a la carga de assets; coloca funcionalidades nuevas en archivos separados dentro de `inc/` cuando hagan falta.
- Los bloques personalizados solicitados viven en `blocks/<nombre>/` y se registran desde `inc/blocks.php`.
- El hero usa nubes animadas desde `resources/images/hero/`; respeta `prefers-reduced-motion` al añadir animaciones.
- El bloque `video-card` abre el video de YouTube solo cuando la persona activa la miniatura.
- Los bloques deben usar `wp.blockEditor.useBlockProps()` en su vista de edición para conservar selección y herramientas de Gutenberg.
- Las secciones con Beto y dos columnas se arman con `section-container`, columnas de WordPress y `section-heading`.
- Los botones usan `inc/buttons.php` en el sitio y `blocks/shared/button.js` en el editor; mantén ambos iguales.
- `section-container` acepta bloques internos, en particular `section-heading` y `audience-cards`, y puede llevar color o imagen de fondo.
- No inventes decisiones visuales o de contenido; pregunta o presenta opciones cuando sean necesarias.

## Comandos

- `pnpm dev`: servidor Vite para desarrollo.
- `pnpm build`: compila CSS y JavaScript hacia `dist/`.
