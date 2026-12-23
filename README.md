<h1 align="center">Verse Edition · Panel de Gestión</h1>

<p align="center">
  <strong>Sistema web interno de producción, seguimiento comercial y gestión de equipo para Verse Edition.</strong><br>
  Desarrollado junto al equipo de <a href="https://ascentcreate.com">Ascent</a> · Proyecto comercial en producción
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Estado-En%20producci%C3%B3n-0ea5e9?style=flat-square" alt="En producción">
  <img src="https://img.shields.io/badge/Tipo-Cliente%20real%20(Ascent)-1e3a5f?style=flat-square" alt="Cliente real">
  <img src="https://img.shields.io/badge/Rol-Desarrollo%20Frontend-0f766e?style=flat-square" alt="Desarrollo Frontend">
  <img src="https://img.shields.io/badge/C%C3%B3digo-Privado%20(caso%20de%20estudio)-475569?style=flat-square" alt="Código privado">
</p>

<p align="center">
  <a href="https://verseedition.com/"><strong>Tienda Verse Edition</strong></a> ·
  <a href="https://gestion.verseedition.com/"><strong>Panel de Gestión</strong></a> ·
  <a href="https://ascentcreate.com"><strong>Ascent</strong></a>
</p>

<p align="center">
  <a href="assets/01-kanban.webp"><img src="assets/01-kanban.webp" width="100%" alt="Tablero Kanban de producción en Verse Edition Gestión con columnas En revisión, En proceso, Completada y Clientes Fidelizados"></a>
</p>

> **Nota sobre este repositorio:** Se trata de un proyecto comercial entregado a un cliente real. El código fuente es privado; este repositorio funciona como **caso de estudio visual y funcional** autorizado por el cliente, usando datos de demostración y contactos anonimizados.

---

## Sobre el proyecto

[**Verse Edition**](https://verseedition.com/) ofrece más de 180 animaciones, alertas, overlays, packs de batalla y recursos digitales para creadores en TikTok Live.

Para centralizar su operación diaria, desarrollamos una **plataforma interna de gestión** que permite al equipo organizar pedidos de producción, entregar archivos al cliente, controlar vencimientos, dar seguimiento a interesados comerciales y administrar accesos del equipo desde un solo lugar.

## Mi rol

**Alejandro Córdova Espinoza — Desarrollo Frontend (con [Ascent](https://ascentcreate.com))**

- Diseño e implementación de las vistas principales en modo oscuro y tema adaptable (móvil y escritorio).
- Construcción de flujos interactivos: tablero Kanban, vista lista, modales de edición, filtros, búsqueda, agenda diaria y centro de notificaciones.
- Desarrollo del módulo de seguimiento comercial (mini-CRM) y gestión de colaboradores con roles y estados de acceso.

---

## Recorrido por la plataforma

### 1. Producción: vista Kanban y vista lista

El flujo principal organiza cada encargo en cuatro etapas (**En revisión**, **En proceso**, **Completada** y **Clientes Fidelizados**) con códigos únicos (`VE-xxx`), prioridades, fechas objetivo, categorías, responsables, búsqueda en tiempo real, filtros y exportación.

| Vista Lista por etapas | Ficha de tarea (`VE-026`) |
|:---:|:---:|
| [![Vista lista de producción con miniaturas, prioridad, responsable y fecha objetivo](assets/02-lista.webp)](assets/02-lista.webp) | [![Modal de edición de tarea con detalles, categoría, prioridad, fecha objetivo y posición](assets/03-editar-tarea.webp)](assets/03-editar-tarea.webp) |
| Alterna entre Kanban y tabla filtrable con selección múltiple y acceso rápido por etapa. | Edita encargo, prioridad, responsable, fecha objetivo, posición y consulta el historial. |

### 2. Archivos, entregables y subtareas

Cada tarea incluye pestañas para **Archivos**, **Subtareas** y **Comentarios**, facilitando la revisión interna y la entrega ordenada al cliente.

| Entrega de archivos y portada | Subtareas con progreso |
|:---:|:---:|
| [![Pestaña de archivos con portada, subida de fotos y videos y opción para compartir tarea](assets/04-archivos.webp)](assets/04-archivos.webp) | [![Pestaña de subtareas mostrando barra de avance 2 de 2 completadas](assets/05-subtareas.webp)](assets/05-subtareas.webp) |
| Sube hasta 6 fotos (20 MB c/u) o videos MP4/MOV (50 MB), define portada y comparte la tarea con el cliente. | Divide cada encargo en pasos verificables con barra de avance en tiempo real. |

### 3. Agenda diaria (`Mi día`) y notificaciones

El equipo cuenta con una vista rápida de prioridades del día, calendario integrado y alertas automáticas de fechas vencidas o por vencer.

| `Mi día` (Agenda y Calendario) | Centro de notificaciones |
|:---:|:---:|
| [![Modal Mi día mostrando tareas vencidas, de hoy y próximas](assets/06-mi-dia.webp)](assets/06-mi-dia.webp) | [![Panel de notificaciones con alertas de vencimiento y fecha vencida](assets/07-notificaciones.webp)](assets/07-notificaciones.webp) |
| Agrupa vencidos, pendientes de hoy y próximos, con acceso a calendario y atajos de teclado. | Avisos en tiempo real con opción para marcar todo como leído o silenciar alertas. |

### 4. Seguimiento comercial (`Interesados`) y `Equipo`

Además de producción, la plataforma integra un **mini-CRM** para dar seguimiento a clientes potenciales y un panel de **colaboradores** para controlar accesos y carga operativa.

| Seguimiento comercial (mini-CRM) | Colaboradores y roles |
|:---:|:---:|
| [![Módulo de seguimiento comercial con estados, agenda de contacto e historial](assets/08-interesados.webp)](assets/08-interesados.webp) | [![Módulo de colaboradores con roles, estado de acceso y tareas asignadas](assets/09-equipo.webp)](assets/09-equipo.webp) |
| Gestiona leads por estado (*Nuevo*, *Contactado*, *En seguimiento*, *Ganado*), canal de origen, próximo contacto e historial. | Administra roles (*Administrador*, *Jefe*), carga del equipo, tareas/interesados asignados y activación de accesos. |

### 5. Inicio de sesión

Acceso privado con persistencia de sesión configurable, recuperación de contraseña y cambio de tema.

<p align="center">
  <a href="assets/10-login.webp"><img src="assets/10-login.webp" width="88%" alt="Pantalla de inicio de sesión de Verse Edition Gestión con opción de mantener sesión por 14 días y cambio de tema"></a>
</p>

---

## Funcionalidades principales

- **Gestión de producción dual:** vista Kanban y vista Lista con filtros, búsqueda, códigos `VE-xxx`, prioridades, etiquetas, selección múltiple y exportación.
- **Colaboración por tarea:** archivos adjuntos (fotos y video), selección de portada, enlace para **Compartir tarea** con el cliente, subtareas con progreso, comentarios, plantillas e historial.
- **Control de tiempos:** modal **Mi día** (Agenda + Calendario + atajos de teclado) y campana de **Notificaciones** para vencimientos.
- **Mini-CRM comercial:** registro de interesados desde WhatsApp, Instagram o TikTok, agenda de próximo contacto, historial cronológico y exportación.
- **Administración de equipo:** control de roles, consulta de carga de trabajo, asignación de tareas/leads y desactivación de accesos.
- **Acceso seguro:** autenticación privada con opción de mantener sesión por 14 días y recuperación de contraseña.

---

## Créditos y contacto

- **Cliente:** [Verse Edition](https://verseedition.com/)
- **Equipo de desarrollo:** [Ascent](https://ascentcreate.com)
- **Autor del caso de estudio:** Alejandro Córdova Espinoza — [GitHub](https://github.com/mysticc101) · [LinkedIn](https://www.linkedin.com/in/alejandro-c%C3%B3rdova-espinoza-79a4a7291)

<p align="center"><sub>Las capturas se muestran con fines de portafolio utilizando datos de demostración y correos/teléfonos anonimizados.</sub></p>
