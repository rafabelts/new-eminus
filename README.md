# Visualizador de pendientes de eminus

La extensión permite visualizar las actividades pendientes de los cursos que se tengan en activo y dirigirse a la sección de entrega de la seleccionada.

## Instalación y Uso

Por el momento se esta esperando la revisión de la chrome web store. Pero de igual forma se puede descargar siguiendo los siguientes pasos:

1. Clona este repositorio o descarga los archivos.
2. Instala Node.js (20.19+ o 22.12+) y pnpm. Desde la carpeta del proyecto, instala las dependencias y compila la extensión:

   ```sh
   pnpm install --frozen-lockfile
   pnpm build
   ```

   Esto genera `dist/background.js`, `dist/content.js` y `dist/content.css`, necesarios para cargar la extensión. La carpeta `dist` no se incluye en el repositorio.
3. Abre Chrome y ve a chrome://extensions/.
4. Activa el "Modo desarrollador" en la esquina superior derecha.
5. Haz clic en "Cargar extensión sin empaquetar" y selecciona la carpeta del proyecto que contiene `manifest.json`.
6. ¡Listo! Empieza a visualizar tus actividades pendientes.

Si Chrome muestra `Could not load background script` o `Could not load manifest`, verifica que `pnpm build` haya terminado correctamente y vuelve a cargar la extensión. Después de modificar el código, ejecuta `pnpm build` y pulsa el botón de recarga de la extensión en chrome://extensions/.

## Licencia

Licenciado bajo la licencia [MIT](LICENSE.txt).
