# Guía de interfaces

Las interfaces se seleccionan automáticamente desde la sesión iniciada. Los archivos HTML de esta carpeta son accesos directos al contenedor común (`app.html`); no duplican la autenticación ni la navegación.

## Dónde editar cada parte

- **Estructura compartida:** `app.html` (barra lateral, cabecera, zona donde se dibuja cada vista, modal y notificaciones).
- **Administrador general:** funciones `adminDashboard`, `areasView`, `staffView`, `learnersView`, `reportsView`, `planView`, `importView` y `settingsView` en `assets/js/app.js`.
- **Administrador de área:** funciones `areaDashboard`, `createActivityView`, `activitiesView`, `capacityView` y `attendanceView` en `assets/js/app.js`.
- **Aprendiz nuevo:** funciones `newLearnerDashboard`, `onboardingView` y las vistas compartidas `eventsView`, `servicesView` y `profileView` en `assets/js/app.js`.
- **Aprendiz antiguo:** funciones `oldLearnerDashboard`, `enrollmentsView`, `historyView` y las vistas compartidas `eventsView`, `servicesView` y `profileView` en `assets/js/app.js`.
- **Estilos compartidos:** `assets/css/global.css`.
- **Estilos propios por rol:** `assets/css/admin-general.css`, `admin-area.css`, `aprendiz-nuevo.css` y `aprendiz-antiguo.css`. Cada hoja se carga de forma independiente y se activa mediante la clase `role-*` del `body`.
- **Inicio de sesión y registro:** `index.html`, `pages/registro.html`, `pages/recuperar.html` y `assets/js/auth.js`.

## Nota de arquitectura

El prototipo conserva un único motor JavaScript para compartir autenticación, almacenamiento, permisos, navegación y componentes. Las funciones que generan el contenido de cada vista están identificadas arriba para facilitar su localización. Las hojas CSS por rol están separadas para que puedas personalizar cada diseño sin mezclar sus reglas.
