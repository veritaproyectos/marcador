# 🤾 Marcador Balonmano

Marcador electrónico para el móvil, en blanco y rojo, pensado para los partidos de balonmano de base.
Funciona sin conexión y se instala como una app más desde el navegador.

## Qué hace

- Marcador grande con **+ GOL** y **−1** para cada equipo.
- Crono por partes (minutos y número de partes configurables). Se para solo al final de cada parte y pita.
- **Tiempos muertos**: cuenta atrás de 1 minuto a pantalla completa, máximo 3 por equipo y 2 por parte.
- **Exclusiones de 2'**: varias a la vez, avisa cuando el jugador puede volver a entrar y marca la 3ª exclusión de un jugador.
- **Logo del club** y **rivales guardados con su logo**: tocas el nombre del rival y lo eliges de la lista.
- Plantilla con dorsales para apuntar quién marca y quién es excluido.
- Pantalla siempre encendida mientras se usa, y el partido se guarda aunque se cierre la app.
- Historial de partidos con goleadores y botón para compartir el resultado por WhatsApp.
- Pensada para usarse **en horizontal**, como un marcador de pabellón: nuestro equipo a la izquierda, el crono en el centro y el rival a la derecha. El botón del reloj de arriba abre la lista de jugadas.

## Publicarla en GitHub (gratis)

1. Crea una cuenta en [github.com](https://github.com) si no la tienes.
2. Pulsa **New repository**, ponle un nombre (por ejemplo `marcador-balonmano`), márcalo como **Public** y créalo.
3. En el repositorio, pulsa **Add file → Upload files** y arrastra **todo el contenido** de esta carpeta
   (`index.html`, `manifest.json`, `sw.js`, `logo.png`, `README.md` y los tres iconos `.png`). Pulsa **Commit changes**.
4. Ve a **Settings → Pages**. En *Branch* elige `main` y carpeta `/ (root)`, y pulsa **Save**.
5. En un par de minutos tendrás la app en `https://TU-USUARIO.github.io/marcador-balonmano/`.

## Instalarla en el móvil

- **Android (Chrome):** abre el enlace → menú ⋮ → **Instalar aplicación** (o *Añadir a pantalla de inicio*).
- **iPhone (Safari):** abre el enlace → botón **Compartir** → **Añadir a pantalla de inicio**.

## Personalizar

- **Logo del club:** desde la propia app (⚙️ Ajustes → Cambiar logo). Si prefieres que venga de serie para
  todos los que instalen la app, sube una imagen llamada `logo.png` a la raíz del repositorio.
- **Icono de la app:** sustituye los archivos `icon-192.png`, `icon-512.png` y `apple-touch-icon.png` por el escudo del club con los mismos nombres y tamaños
  (192×192, 512×512 y 180×180 píxeles).
- Los rivales, la plantilla y el historial se guardan **en cada móvil**, no en GitHub.

## Actualizar

Si cambias algún archivo, abre `sw.js` y cambia `marcador-v1` por `marcador-v2` (y así sucesivamente)
para que los móviles que ya la tienen instalada descarguen la versión nueva.
