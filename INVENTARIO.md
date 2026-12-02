# Inventario de interfaces

| Archivo | Responsabilidad |
|---|---|
| `index.html` | Login y acceso de demostración protegido |
| `pages/registro.html` | Registro manual y punto de integración Google |
| `pages/recuperar.html` | Solicitud de recuperación simulada |
| `app.html` | Contenedor de la aplicación y navegación |
| `assets/css/global.css` | Sistema visual responsive compartido |
| `assets/js/auth.js` | Login, registro, validaciones, sesión y demo |
| `assets/js/app.js` | Menús por rol, dashboards, módulos, CRUD local y reportes |

Las vistas funcionales dentro del contenedor son: resumen institucional, resumen de área, bienvenida, resumen de aprendiz antiguo, áreas, encargados, aprendices, actividades, crear actividad, cupos/aforo, asistencia, programación trimestral, importación CSV, reportes, configuración, ruta de bienvenida, eventos, servicios, inscripciones, historial y perfil.


### Corrección v4
El formulario de creación de actividades ahora tiene un botón submit explícito y un flujo de guardado con control de errores y reversión si falla `localStorage`.
