[![Verse Edition · Plataforma de producción y entregas. Alejandro Córdova, equipo de Ascent.](assets/portada.png)](assets/produccion.webp)

# Verse Edition · Gestión de producción y entregas

[Vídeo de escritorio · 19 s](https://github.com/mysticc101/verse-edition-gestion/raw/refs/heads/main/assets/edicion.mp4) &nbsp; · &nbsp; [Vídeo móvil · 10 s](https://github.com/mysticc101/verse-edition-gestion/raw/refs/heads/main/assets/entrega.mp4) &nbsp; · &nbsp; [Decisiones técnicas](DECISIONES.md)

Verse Edition crea animaciones y piezas gráficas para creadores de contenido. En Ascent desarrollamos una plataforma para que ventas, diseño y el cliente puedan seguir el mismo pedido, desde la primera consulta hasta la aprobación de una versión concreta.

**Mi trabajo.** Diseñé y desarrollé el frontend en React y TypeScript. Amplié la API en Node.js y Fastify con permisos por tablero, resolución de ediciones simultáneas y publicación de entregas por versión.

## Del contacto al tablero

En la ficha comercial, el equipo consulta el historial y programa el próximo contacto. Cuando gana una venta, puede crear la tarea desde la misma ficha. En producción, el tablero permite ver el avance y la lista facilita comparar fechas y responsables.

| Seguimiento comercial | Producción |
| :--- | :--- |
| [![Ficha comercial con la agenda de contactos y el historial](assets/seguimiento.webp)](assets/seguimiento.webp) | [![Tablero con las etapas de producción, responsables y archivos](assets/produccion.webp)](assets/produccion.webp) |

[Ver las tareas en lista](assets/lista.webp) · [Abrir el calendario móvil](assets/calendario.webp) · [Consultar el registro y los permisos](assets/permisos.webp)

## Dos personas editan la misma tarea

Mientras una persona cambia el título, otra modifica ese mismo título y añade una indicación. Guardar el formulario completo podría borrar parte del trabajo. Implementé una comparación entre el original, el borrador y la última revisión. **Solo se pide decidir sobre el título.** La indicación del equipo se conserva.

| 1 · Elegir entre los dos títulos | 2 · Revisar el resultado |
| :--- | :--- |
| [![El editor elige su título para la portada](assets/conflicto.webp)](assets/conflicto.webp) | [![Se conserva la instrucción de incluir el logotipo en la esquina superior](assets/resultado.webp)](assets/resultado.webp) |

[Descargar la grabación de escritorio · MP4, 1920 × 1080](https://github.com/mysticc101/verse-edition-gestion/raw/refs/heads/main/assets/edicion.mp4)

## Qué recibe el cliente

Separé los archivos de trabajo de la entrega publicada. El cliente puede aprobar esa versión o pedir cambios desde el teléfono. Si el equipo publica una versión nueva, la respuesta de una pestaña anterior no puede aprobarla por accidente.

<p align="center">
  <a href="assets/movil.webp"><img src="assets/movil.webp" alt="El equipo organiza las tareas en el tablero móvil" width="28%"></a>
  &nbsp;&nbsp;
  <a href="assets/cliente.webp"><img src="assets/cliente.webp" alt="El cliente revisa el archivo publicado y decide si necesita cambios" width="28%"></a>
  &nbsp;&nbsp;
  <a href="assets/aprobada.webp"><img src="assets/aprobada.webp" alt="Confirmación de la versión aprobada" width="28%"></a>
</p>

[Descargar la grabación móvil · MP4, 1080 × 2160](https://github.com/mysticc101/verse-edition-gestion/raw/refs/heads/main/assets/entrega.mp4) · [Ver la entrega en escritorio](assets/revision.webp)

## Arquitectura y comprobaciones

El frontend en React, TypeScript y Vite consume una API REST en Fastify. El servidor comprueba permisos y revisiones antes de guardar los datos con Drizzle ORM y MySQL. Las consultas de espera larga permiten recibir avisos de cambios sin recargar el editor.

| Pruebas locales | Resultado | Qué comprobé |
| --- | ---: | --- |
| Interfaz · Playwright y Chrome con API simulada | 62 de 62 | Borradores entre pestañas, conflictos, gestos móviles y caducidad de sesión. |
| Backend · Vitest con MySQL aislado | 120 de 120 | Permisos, escrituras concurrentes, publicación y revocación de enlaces. |

[Leer las decisiones, sus límites y las pruebas que las respaldan](DECISIONES.md)

## Equipo y privacidad

Jamil desarrolló la base de la API y su migración a TypeScript. Trabajé sobre esa base con el equipo de Ascent, que participó en la definición de flujos, las pruebas y el despliegue.

Este repositorio documenta un producto comercial de código privado. Preparé las capturas y los vídeos con la interfaz real ejecutada en local, datos ficticios y respuestas de API simuladas. El uso del material visual está autorizado.
