<h1 align="center">Verse Edition · Panel de Gestión</h1>

<p align="center">
  <strong>Sistema web interno que desarrollé junto a <a href="https://ascentcreate.com">Ascent</a> para gestionar la producción, los interesados comerciales y el equipo de <a href="https://verseedition.com/">Verse Edition</a>.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Estado-En%20producci%C3%B3n-0ea5e9?style=flat-square" alt="En producción">
  <img src="https://img.shields.io/badge/Rol-Frontend%20y%20Backend-0f766e?style=flat-square" alt="Frontend y Backend">
  <img src="https://img.shields.io/badge/React%2019%20%C2%B7%20Fastify%205%20%C2%B7%20MySQL-1e3a5f?style=flat-square" alt="Stack principal">
  <img src="https://img.shields.io/badge/C%C3%B3digo-Privado-475569?style=flat-square" alt="Código privado">
</p>

<p align="center">
  <a href="https://verseedition.com/"><strong>Tienda Verse Edition</strong></a> ·
  <a href="https://gestion.verseedition.com/"><strong>Panel en producción</strong></a> ·
  <a href="https://ascentcreate.com"><strong>Ascent</strong></a>
</p>

<p align="center">
  <a href="assets/01-kanban.webp"><img src="assets/01-kanban.webp" width="100%" alt="Tablero Kanban de producción en Verse Edition Gestión con columnas En revisión, En proceso, Completada y Clientes Fidelizados"></a>
</p>

> Como es un sistema comercial entregado a un cliente real, **el código fuente es privado**. Armé este repositorio con permiso del cliente para mostrar parte de la interfaz y del trabajo técnico usando datos de demostración y contactos anonimizados.

---

## De qué trata

[**Verse Edition**](https://verseedition.com/) vende más de 180 animaciones, alertas, overlays y packs digitales para creadores en TikTok Live.

Junto a mis compañeros de [**Ascent**](https://ascentcreate.com) construimos una plataforma interna para centralizar su operación diaria: desde que llega un interesado por redes sociales hasta que se asigna la producción, se revisa, se versiona la entrega y se comparte con el cliente.

## En qué me enfoqué

Me encargué del **frontend completo** y también de **parte del backend** (endpoints de la API, lógica de negocio, permisos y pruebas), trabajando en ambos proyectos del sistema (`verse-gestion-web` y `verse-gestion-api`).

---

## Un vistazo a la interfaz (escritorio)

Estas capturas muestran solo una parte de los módulos y flujos que tiene el sistema:

### Producción: Kanban, lista y edición

Cada encargo tiene código único (`VE-xxx`), prioridad, fecha objetivo, categoría, responsable, búsqueda en tiempo real, filtros, selección múltiple y exportación a Excel.

| Vista lista por etapas | Ficha de tarea (`VE-026`) |
|:---:|:---:|
| [![Vista lista de producción con miniaturas, prioridad, responsable y fecha objetivo](assets/02-lista.webp)](assets/02-lista.webp) | [![Modal de edición de tarea con detalles, categoría, prioridad, fecha objetivo y posición](assets/03-editar-tarea.webp)](assets/03-editar-tarea.webp) |
| Permite alternar entre tablero Kanban y tabla filtrable con acceso rápido por etapa. | Edita encargo, prioridad, fecha objetivo, posición y abre el historial. |

### Entregables y subtareas

| Entrega de archivos y portada | Subtareas con progreso |
|:---:|:---:|
| [![Pestaña de archivos con portada, subida de fotos y videos y opción para compartir tarea](assets/04-archivos.webp)](assets/04-archivos.webp) | [![Pestaña de subtareas mostrando barra de avance 2 de 2 completadas](assets/05-subtareas.webp)](assets/05-subtareas.webp) |
| Subida de fotos y videos (MP4/MOV), selección de portada y control de entregas al cliente. | Desglose por pasos con barra de avance en tiempo real. |

### Agenda diaria (`Mi día`) y notificaciones

| `Mi día` (agenda y calendario) | Notificaciones |
|:---:|:---:|
| [![Modal Mi día mostrando tareas vencidas, de hoy y próximas](assets/06-mi-dia.webp)](assets/06-mi-dia.webp) | [![Panel de notificaciones con alertas de vencimiento y fecha vencida](assets/07-notificaciones.webp)](assets/07-notificaciones.webp) |
| Agrupa vencidos, tareas de hoy y próximos, con vista de calendario y atajos de teclado. | Recordatorios automáticos con sonido, opción de silenciar y marcar como leídas. |

### Seguimiento comercial (`Interesados`) y `Equipo`

| Seguimiento comercial (mini-CRM) | Colaboradores y roles |
|:---:|:---:|
| [![Módulo de seguimiento comercial con estados, agenda de contacto e historial](assets/08-interesados.webp)](assets/08-interesados.webp) | [![Módulo de colaboradores con roles, estado de acceso y tareas asignadas](assets/09-equipo.webp)](assets/09-equipo.webp) |
| Leads por estado, canal de origen, próximo contacto, historial y exportación. | Roles, carga de trabajo, tareas/interesados asignados y gestión de accesos. |

### Inicio de sesión

<p align="center">
  <a href="assets/10-login.webp"><img src="assets/10-login.webp" width="85%" alt="Pantalla de inicio de sesión con recordar sesión por 14 días, recuperación de contraseña y cambio de tema"></a>
</p>

---

## También adaptado a celular

Rediseñé la navegación móvil con barra inferior flotante, gestos suaves y modales compactos para que el equipo pueda operar desde el teléfono:

| Kanban móvil | Calendario en `Mi día` | Permisos por tablero |
|:---:|:---:|:---:|
| [![Tablero Kanban en versión móvil con barra de navegación inferior flotante](assets/11-movil-kanban.webp)](assets/11-movil-kanban.webp) | [![Vista de calendario mensual en móvil dentro de Mi día](assets/12-movil-calendario.webp)](assets/12-movil-calendario.webp) | [![Formulario móvil de colaborador con permisos por tablero](assets/13-movil-permisos.webp)](assets/13-movil-permisos.webp) |
| Vista rápida del tablero y filtros desde el teléfono. | Calendario mensual con indicadores por día. | Alta de colaborador con selección de tableros compartidos. |

| Menciones (`@`) en comentarios | Historial y entregas | Papelera y deshacer |
|:---:|:---:|:---:|
| [![Comentarios internos con autocompletado de menciones @ en móvil](assets/14-movil-menciones.webp)](assets/14-movil-menciones.webp) | [![Historial de tarea con pestañas Actividad y Entregas](assets/15-movil-historial.webp)](assets/15-movil-historial.webp) | [![Papelera de últimos 30 días con restauración y aviso de deshacer](assets/16-movil-papelera.webp)](assets/16-movil-papelera.webp) |
| Autocompletado de `@usuario` que notifica al equipo. | Registro de actividad y versiones de entrega. | Restauración por 30 días, eliminación definitiva y *Deshacer*. |

---

## Algunas capacidades destacadas

Estas son solo parte de las funcionalidades implementadas en la plataforma (hay más flujos internos y ajustes que no aparecen en las capturas):

- **Operación y productividad:** Kanban y lista, duplicación de tareas, plantillas reutilizables, archivado de tableros, atajos de teclado y guardado automático de borradores.
- **Colaboración confiable:** menciones (`@`), comentarios internos, historial de cambios, **resolución de conflictos cuando dos personas editan la misma tarea**, y notificaciones con sonido y recordatorios automáticos.
- **Entregas al cliente:** adjuntos de foto y video (procesados con `sharp` y `mp4box`), historial de versiones y control de publicación de entregas.
- **Flujo comercial conectado:** detección de interesados duplicados y creación de tareas en Producción directamente desde ventas concretadas.
- **Seguridad y administración:** permisos por tablero, invitaciones por correo, papelera con restauración y *Deshacer*, y reasignación de pendientes al desactivar un colaborador.
- **Exportación y reportes:** generación de archivos Excel tanto en cliente como en servidor.

---

## Stack técnico

| Capa | Tecnologías |
|---|---|
| **Frontend** (`verse-gestion-web`) | React 19 · TypeScript · Vite 8 · Radix UI · Lucide React · `write-excel-file` |
| **Backend** (`verse-gestion-api`) | Node.js 22+ · Fastify 5 · TypeScript · Drizzle ORM · MySQL (`mysql2`) |
| **Validación, docs y seguridad** | Zod · Swagger / OpenAPI (`@fastify/swagger`) · Argon2 · Helmet · CORS · Cookies de sesión |
| **Multimedia, correo y exportación** | `sharp` · `mp4box` · Nodemailer · `write-excel-file` |
| **Pruebas** | Vitest (API) · Node Test Runner + Playwright (E2E web) |

---

## Enlaces y contacto

- **Cliente:** [Verse Edition](https://verseedition.com/) · [Panel de gestión](https://gestion.verseedition.com/)
- **Equipo:** [Ascent](https://ascentcreate.com)
- **Sobre mí:** Alejandro Córdova Espinoza — [GitHub](https://github.com/mysticc101) · [LinkedIn](https://www.linkedin.com/in/alejandro-c%C3%B3rdova-espinoza-79a4a7291)

<p align="center"><sub>Capturas con datos de demostración y contactos anonimizados.</sub></p>
