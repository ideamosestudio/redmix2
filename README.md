# Redmix Hormigonera

Propuesta de Ideamos para [GitHub Pages](https://ideamosestudio.github.io/redmix2/). Demo estática con seis páginas, una calculadora de volumen y una portada con cámara móvil y una losa interactiva en Three.js. La imagen de portada y el modelo interactivo son representaciones ilustrativas.

## Desarrollo

Editar los textos y la estructura en build.py y ejecutar `python build.py` con Python 3.10 o superior. Versionar también los HTML generados. Para ver el sitio usar `python -m http.server 8000`. GitHub Pages sirve la raíz de main directamente.

El formulario prepara un borrador de WhatsApp o del cliente de correo. No hay servidor de envío ni registro de contactos. La demo tiene noindex. Verificar datos, material de marca y circuitos de contacto antes de usar en el dominio definitivo.

Las licencias de Three.js, Anton y Archivo se encuentran en a/. Los recursos de marca pertenecen a sus respectivos titulares.

La portada usa capas fotográficas ilustrativas, máscaras SVG y animación de cámara, ruedas, partículas y tipografía en cover.js. La losa conceptual se anima en Three.js en truck.js y requiere WebGL 2. Textura CC0 concrete_wall_006 de Poly Haven.
