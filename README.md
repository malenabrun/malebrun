# Malena Brun · Diseño de marca

Sitio estático (HTML, CSS y JS sin dependencias). Para publicarlo con GitHub Pages:

1. Crear un repositorio y subir todo el contenido de esta carpeta (index.html, servicios.html, proyectos.html, sobre-mi.html, styles.css, main.js, i18n.js, .nojekyll y la carpeta img/). Los archivos van en la raíz del repositorio, no dentro de otra carpeta.
2. En el repositorio: Settings → Pages → Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`.
3. La web queda en `https://<usuario>.github.io/<repositorio>/`.

Para cambiar textos: index.html (servicios y proyectos se editan en las listas al principio de main.js).
Fotos de los proyectos: se guardan en img/ y se listan en main.js (`shots`, `ctrlShots`, `alulaShots`, `dotShots`: ruta, texto alternativo, ancho, alto). Cómo se agrupan en filas lo define `galleryRows` en main.js. La foto del círculo de cada trabajo en el inicio es el último dato de cada proyecto en la lista `projects` de main.js.

Páginas: index.html (inicio, trabajos seleccionados y contacto), servicios.html, proyectos.html (cada proyecto se abre en proyectos.html#nombre) y sobre-mi.html. El header se repite en cada página: si cambiás un link, cambialo en las cuatro.

Idioma: el botón EN/ES del header cambia toda la web a inglés y recuerda la elección entre páginas. Los textos en inglés están en i18n.js, con el texto en español como clave: si cambiás un texto en el HTML, actualizá también su línea en i18n.js.
