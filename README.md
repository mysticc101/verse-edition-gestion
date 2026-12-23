<h1 align="center">Verse Edition · Panel de Gestión</h1>

<p align="center">
  <strong>Sistema web interno que desarrollé junto a <a href="https://ascentcreate.com">Ascent</a> para gestionar la producción, los interesados comerciales y el equipo de <a href="https://verseedition.com/">Verse Edition</a>.</strong>
</p>

<p align="center">
  <a href="https://verseedition.com/"><strong>Tienda</strong></a> ·
  <a href="https://gestion.verseedition.com/"><strong>Panel en producción</strong></a> ·
  <a href="assets/pc.mp4"><strong>Video PC</strong></a> ·
  <a href="assets/cel.mp4"><strong>Video celular</strong></a> ·
  <a href="https://ascentcreate.com"><strong>Ascent</strong></a>
</p>

<p align="center">
  <a href="assets/01-kanban.webp"><img src="assets/01-kanban.webp" width="100%" alt="Tablero Kanban de producción de Verse Edition Gestión"></a>
</p>

> El código fuente es privado por ser un proyecto comercial. Este repositorio funciona como muestra visual y técnica autorizada por el cliente, con datos de demostración y contactos anonimizados.

---

## De qué trata

[**Verse Edition**](https://verseedition.com/) vende más de 180 animaciones, alertas, overlays y packs digitales para creadores en TikTok Live. Junto a mis compañeros de [**Ascent**](https://ascentcreate.com) construimos este panel para centralizar su operación: desde la llegada de interesados hasta la producción, entrega y seguimiento del equipo.

Me encargué del **frontend completo** y de **parte del backend** (endpoints de la API, lógica de negocio, permisos y pruebas) en ambos repositorios privados (`verse-gestion-web` y `verse-gestion-api`).

## Recorrido en video

- [Ver recorrido en PC (`assets/pc.mp4`)](assets/pc.mp4)
- [Ver recorrido en celular (`assets/cel.mp4`)](assets/cel.mp4)

## Capturas principales

### Escritorio

| Vista lista de producción | Entrega de archivos al cliente |
|:---:|:---:|
| [![Vista lista por etapas con códigos VE-xxx, prioridades y fechas](assets/02-lista.webp)](assets/02-lista.webp) | [![Pestaña de archivos con portada, fotos, videos y opción para compartir tarea](assets/04-archivos.webp)](assets/04-archivos.webp) |
| Alterna entre Kanban y tabla filtrable con selección múltiple y exportación a Excel. | Fotos/videos (MP4/MOV), portada y control de entregas compartidas. |

| Seguimiento comercial (mini-CRM) | Colaboradores y roles |
|:---:|:---:|
| [![Seguimiento comercial con estados, agenda de contacto e historial](assets/08-interesados.webp)](assets/08-interesados.webp) | [![Módulo de colaboradores con roles y carga del equipo](assets/09-equipo.webp)](assets/09-equipo.webp) |
| Leads por estado, canal, próximo contacto e historial. | Roles, carga de trabajo, asignaciones y control de accesos. |

### Celular

| Kanban móvil | Calendario (`Mi día`) | Permisos por tablero | Papelera y *Deshacer* |
|:---:|:---:|:---:|:---:|
| [![Kanban móvil con barra inferior flotante](assets/11-movil-kanban.webp)](assets/11-movil-kanban.webp) | [![Calendario mensual en móvil](assets/12-movil-calendario.webp)](assets/12-movil-calendario.webp) | [![Alta de colaborador con permisos por tablero](assets/13-movil-permisos.webp)](assets/13-movil-permisos.webp) | [![Papelera de 30 días con restauración y deshacer](assets/16-movil-papelera.webp)](assets/16-movil-papelera.webp) |

## Otras capacidades del sistema

Estas capturas muestran solo una parte. La plataforma también incluye:

- **Resolución de conflictos** cuando dos personas editan la misma tarea y guardado automático de borradores.
- **Menciones (`@`)**, recordatorios automáticos con sonido, historial de cambios y versiones de entrega.
- **Detección de interesados duplicados** y creación de tareas directamente desde ventas concretadas.
- **Plantillas reutilizables**, duplicación y archivado de tableros, invitaciones por correo, atajos de teclado y reasignación de pendientes al desactivar un colaborador.

## Stack técnico

- **Frontend (`verse-gestion-web`):** React 19, TypeScript, Vite 8, Radix UI, Lucide React, `write-excel-file`, pruebas E2E con `node:test` y Playwright.
- **Backend (`verse-gestion-api`):** Node.js 22+, Fastify 5, TypeScript, Drizzle ORM, MySQL (`mysql2`), Zod, Swagger/OpenAPI, Argon2, Helmet, `sharp`, `mp4box`, Nodemailer y Vitest.

## Enlaces

- [Verse Edition](https://verseedition.com/) · [Panel de gestión](https://gestion.verseedition.com/) · [Ascent](https://ascentcreate.com)
- [GitHub](https://github.com/mysticc101) · [LinkedIn](https://www.linkedin.com/in/alejandro-c%C3%B3rdova-espinoza-79a4a7291)
