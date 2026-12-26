# Decisiones de ingeniería

[Volver al proyecto](README.md) · [Abrir el recorrido](https://mysticc101.github.io/verse-edition-gestion/)

## Límites del sistema

| Componente | Responsabilidad |
| --- | --- |
| React, TypeScript y Vite | Mantener la vista y el borrador, mostrar conflictos y gestionar interacciones táctiles y de teclado. |
| Node.js, Fastify y validación con Zod | Autenticar, autorizar operaciones, validar entradas y coordinar escrituras y entregas. |
| Drizzle ORM y MySQL | Persistir usuarios, asignaciones, revisiones, historial y relaciones entre versiones. |
| Integraciones | Envío de invitaciones y recuperación por SMTP cuando está configurado. Exportación de registros a Excel y CSV. |

La base del backend es trabajo del equipo. En mi parte del desarrollo, la decisión transversal fue mantener la interacción en el navegador y comprobar las reglas de negocio también en el servidor.

## 1. Evitar que el último en guardar borre lo anterior

**Riesgo.** Un formulario abierto varios minutos puede representar una versión antigua. Bloquear toda la tarea mientras se edita también impediría que otro diseñador trabajase en un campo independiente.

**Decisión.** Usé control de concurrencia optimista. La petición de edición incluye la revisión que conoce el navegador. Ante un conflicto, recupero el estado actual y comparo cada campo con la base que recibió el editor.

| Situación | Comportamiento |
| --- | --- |
| Solo cambió el equipo | Conservar su valor. |
| Solo cambió mi borrador | Enviar mi cambio sobre la revisión actual. |
| Ambos llegamos al mismo valor | Omitir la escritura redundante. |
| Ambos cambiamos el mismo campo de forma distinta | Pedir una elección y guardar los cambios necesarios con la nueva revisión. |

**Coste.** La interfaz necesita mantener la base y el borrador por separado. En campos compuestos, como una lista de subtareas, la elección puede afectar al campo entero. Es una resolución por campos, sin edición colaborativa carácter a carácter.

[Probar un ejemplo con dos títulos](https://mysticc101.github.io/verse-edition-gestion/#prueba)

## 2. Actualizar el tablero sin desmontar el editor

Una recarga completa pierde la posición del cursor y puede interrumpir una edición. Integré una consulta de espera larga con un cursor. Después de confirmar una escritura, se avisa de las áreas afectadas. El navegador vuelve a pedir sus datos con los permisos del usuario.

La pestaña oculta pausa la escucha. Al recuperar la conexión se retoma la consulta y existen mecanismos de refresco ante fallos. El coste es mantener peticiones en espera y gestionar reconexiones. En un despliegue con varias instancias conviene validar la entrega de avisos entre procesos y medir la carga antes de escalar.

## 3. Dar acceso de lectura sin ceder la edición

Un colaborador puede necesitar contexto sobre otras tareas sin tener permiso para modificarlas. Separé el acceso de lectura por tablero de la capacidad de editar tareas propias o asignadas. El servidor comprueba el permiso aunque el cliente intente enviar una operación directamente.

El sistema usa sesiones con cookies HttpOnly y protección CSRF. Al desactivar una cuenta se revocan sus sesiones. El trabajo pendiente puede reasignarse y existen controles para conservar un administrador activo. El coste de esta granularidad es que también hay que revisar permisos en búsquedas, exportaciones y vistas de detalle.

## 4. Publicar una entrega deliberadamente

Si el enlace mostrase siempre el borrador más reciente, el cliente podría aprobar una pieza mientras el equipo la está sustituyendo. Separé la versión publicada de los archivos en edición. La respuesta identifica la versión revisada y la API rechaza respuestas desactualizadas.

El enlace puede caducar o revocarse. La aprobación externa queda separada de la ubicación interna de la tarjeta. Publicar añade un paso consciente para el diseñador y evita dar por aprobada una revisión posterior.

## 5. Distinguir gestos en pantallas pequeñas

Al deslizar una columna, el movimiento vertical de la lista y la pulsación prolongada de una tarjeta compiten por el mismo gesto. Ajusté el umbral y la dirección del desplazamiento, la vuelta al punto de partida en gestos cortos y la transición entre columnas. También mantuve una alternativa mediante el menú de la tarjeta.

## Qué comprobé

Ejecuté la compilación del frontend y la comprobación de tipos del backend. Las dos suites locales finalizaron sin fallos.

- **62 pruebas de interfaz** con Playwright y respuestas controladas. Entre ellas, conservar el cursor ante un aviso, proteger el borrador más reciente entre pestañas y cerrar una comparación al caducar la sesión.
- **120 pruebas de backend** con Vitest en 14 archivos y una base MySQL aislada. Entre ellas, dos respuestas simultáneas a una entrega solo registran una decisión, restaurar una tarea no reactiva su enlace anterior y dos administradores no pueden eliminar dos veces la misma cuenta.

Estos resultados describen una ejecución local. No miden latencia de producción, disponibilidad, volumen de usuarios ni impacto comercial. La reproducción de los vídeos usa capturas de la interfaz con respuestas simuladas. El comportamiento del servidor se comprueba por separado.
