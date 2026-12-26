[![Verse Edition. Gestión de producción y entregas. Proyecto de Alejandro Córdova con Ascent.](assets/portada.png)](https://mysticc101.github.io/verse-edition-gestion/)

# Verse Edition · Gestión de producción y entregas

**[Explorar la aplicación sin iniciar sesión](https://mysticc101.github.io/verse-edition-gestion/)** · [Probar la edición simultánea](https://mysticc101.github.io/verse-edition-gestion/#prueba) · [Decisiones técnicas](DECISIONES.md)

Verse Edition produce piezas gráficas y animaciones para creadores. Una venta puede convertirse en una tarea, pasar por varios diseñadores y llegar al cliente en distintas versiones. El reto era mantener claro **quién está trabajando en cada pedido y qué versión aprobó el cliente**.

En el equipo de Ascent diseñé y desarrollé el frontend con **React y TypeScript**. Amplié la API con **Node.js, Fastify y MySQL** para resolver ediciones simultáneas, controlar accesos por tablero y separar archivos de trabajo de entregas publicadas.

## Un problema que vale la pena probar

Imagina que cambias el título de una tarea. Mientras escribes, otra persona modifica ese mismo título y añade instrucciones a la descripción. Si se guarda el formulario completo, alguien pierde su trabajo.

Implementé una comparación entre el original, el borrador y la última revisión. El usuario elige el título y conserva las instrucciones del compañero. Estas son dos capturas de la misma operación.

| 1 · Elegir entre los títulos | 2 · Comprobar la descripción |
| --- | --- |
| [![La interfaz pregunta qué título conservar](assets/conflicto.webp)](assets/conflicto.webp) | [![La tarea conserva el título elegido y la indicación del equipo](assets/resultado.webp)](assets/resultado.webp) |

**[Ver la edición en escritorio · 19 s](https://mysticc101.github.io/verse-edition-gestion/#prueba)** · [Descargar MP4](assets/edicion.mp4)

## Del pedido a la entrega

| Etapa | Qué se puede comprobar |
| --- | --- |
| [Seguimiento comercial](assets/seguimiento.webp) | El equipo consulta el historial de cada interesado y puede crear una tarea al concretar una venta. |
| [Tablero](assets/produccion.webp) y [lista](assets/lista.webp) | Las mismas tareas se pueden organizar por etapa o comparar por prioridad, responsable y fecha. |
| [Trabajo en móvil](assets/movil.webp) | El tablero conserva el contexto de las columnas vecinas y permite cambiar de etapa con gestos táctiles. |
| [Revisión del cliente](assets/revision.webp) | El destinatario accede a una versión publicada sin entrar en la cuenta del equipo. |

<p align="center">
  <a href="assets/movil.webp"><img src="assets/movil.webp" alt="Tablero móvil" width="26%"></a>
  &nbsp;&nbsp;
  <a href="assets/cliente.webp"><img src="assets/cliente.webp" alt="El cliente revisa la entrega" width="26%"></a>
  &nbsp;&nbsp;
  <a href="assets/aprobada.webp"><img src="assets/aprobada.webp" alt="La versión queda aprobada" width="26%"></a>
</p>

**[Ver la aprobación en móvil · 10 s](https://mysticc101.github.io/verse-edition-gestion/#entrega)** · [Descargar MP4](assets/entrega.mp4)

## Arquitectura y pruebas

El cliente web en React, TypeScript y Vite consume una API REST en Fastify. La API valida permisos y revisiones antes de persistir cambios con Drizzle ORM y MySQL. Para sincronizar al equipo usa consultas de espera larga con un cursor de cambios.

| Ejecución local | Resultado | Casos representativos |
| --- | ---: | --- |
| Interfaz · Playwright en Chrome, API simulada | 62 de 62 | Borradores en varias pestañas, comparación de versiones, navegación móvil y sesión caducada. |
| Backend · Vitest, MySQL aislado | 120 de 120 | Autorización, escrituras concurrentes, publicación, revocación y recuperación de acceso. |

[Cómo funcionan las decisiones y qué cubren las pruebas](DECISIONES.md)

## Equipo y alcance

Trabajé sobre la API base y la migración a TypeScript de Jamil. El resto del equipo de Ascent participó en la definición de flujos, la revisión de la experiencia, las pruebas y el despliegue.

Este repositorio contiene el **caso de estudio público** y su página estática. El código del sistema de gestión es privado. Grabé la interfaz real en local con datos ficticios y respuestas de API simuladas. La demostración interactiva reproduce un caso concreto en el navegador. No accede a producción.

[Alejandro Córdova](https://github.com/mysticc101) · [Ascent](https://ascentcreate.com/) · [Verse Edition](https://verseedition.com/)
