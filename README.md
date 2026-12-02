# Bienestar SENA — Prototipo funcional v8

Frontend responsive desarrollado con HTML5, CSS3 y JavaScript vanilla. La navegación se adapta al rol guardado en la cuenta y cada rol tiene un menú y un dashboard diferentes.

## Ejecutar

1. Descomprime la carpeta `BienestarSENA-v2`.
2. Abre la carpeta en Visual Studio Code.
3. Ejecuta `index.html` con Live Server (recomendado) o sirve la carpeta con cualquier servidor estático.
4. Ingresa con una cuenta de demostración o usa el acceso de demostración.

## Cuentas de demostración

| Perfil | Correo | Contraseña |
|---|---|---|
| Administrador general | admin.general@bienestar.sena.edu.co | Admin#2026 |
| Administrador de área | admin.area@bienestar.sena.edu.co | Area#2026 |
| Aprendiz nuevo | aprendiz.nuevo@bienestar.sena.edu.co | Aprendiz#2026 |
| Aprendiz antiguo | aprendiz.antiguo@bienestar.sena.edu.co | Aprendiz#2026 |

Clave para abrir el selector de perfiles de demostración: `SENA-DEMO-2026`.

## Módulos por rol

- **Administrador general:** resumen institucional, áreas y dependencias, encargados, directorio de aprendices, reportes, programación trimestral, importación CSV y configuración.
- **Administrador de área:** resumen del área, actividades propias, creación de actividades, programación, cupos/aforo, control de asistencia, participantes y reportes.
- **Aprendiz nuevo:** inicio, ruta de bienvenida, eventos, servicios/beneficios y perfil.
- **Aprendiz antiguo:** resumen personal, eventos, inscripciones, historial, servicios/beneficios y perfil.

## Interactividad incluida

- Inicio de sesión según la cuenta; el usuario no puede asignarse un rol desde el formulario.
- Límite temporal después de cinco intentos fallidos.
- Registro manual de aprendices, con estado inicial `Pendiente` y sin permisos administrativos.
- Selector de perfiles demo protegido por clave.
- Creación de actividades, áreas y encargados.
- Registro de asistencia, solicitud de inscripción, consulta de cupos y búsquedas.
- Importación de actividades desde CSV y exportación de reportes/directorio.
- Edición de datos de contacto y persistencia local con `localStorage`.

## Importante: alcance de seguridad

Este es un prototipo de frontend. Las cuentas, contraseñas y datos se guardan en el navegador y el control de roles se ejecuta en JavaScript del cliente. Esto **no es seguridad de producción**: un usuario técnico puede modificar `localStorage` o el código. Para producción se necesita un backend que valide credenciales con contraseñas hasheadas, emita sesiones seguras (cookies HttpOnly/Secure/SameSite), controle permisos en cada endpoint, gestione recuperación de contraseña y audite acciones.

El botón de Google es un punto de integración visual. OAuth real requiere configurar un proyecto de Google Identity/OAuth y verificar el token en el backend. La recuperación de contraseña también es simulada localmente. No se envían correos.

## Datos

Los datos de demostración se guardan en `localStorage` bajo `bsena_data_v2` y las cuentas en `bsena_users_v2`. Para restablecer el contenido de ejemplo, usa **Configuración → Restablecer datos de demostración** (solo aparece en el administrador general) o borra esas claves desde las herramientas del navegador.


## Logo e imágenes de actividades

- El logo de texto fue sustituido por `assets/img/logo-sena.png`, usando la imagen proporcionada.
- La paleta usa verdes más vivos y saturados, manteniendo contraste para lectura.
- El formulario de actividades incluye **Generar imagen con IA** y asocia la imagen resultante a la tarjeta de actividad.
- En ejecución local sin backend, se crea una portada temática de demostración (no es una imagen generada por IA).
- Para generación real, configura `window.BIENESTAR_AI_IMAGE_ENDPOINT` antes de cargar `assets/js/app.js`. El endpoint debe aceptar `POST` JSON con `name`, `area`, `description` y `prompt`, y responder JSON con `imageUrl` o `url`. La clave del proveedor de IA debe permanecer en el servidor, nunca en JavaScript del navegador.

Ejemplo de configuración en `app.html`, antes de `app.js`:

```html
<script>window.BIENESTAR_AI_IMAGE_ENDPOINT = '/api/ai/activity-image';</script>
<script src="assets/js/app.js" defer></script>
```


## Corrección v4: guardado de actividades

- Se corrigió el botón de envío del formulario: ahora declara explícitamente `type="submit"`.
- Se eliminó el error que ocurría al buscar un botón submit inexistente y que detenía la ejecución antes de guardar.
- La creación valida los campos requeridos y evita duplicados por nombre y fecha.
- La actividad se inserta en el almacenamiento local y, si el navegador rechaza el guardado (por ejemplo, por cuota llena), se revierte el cambio y se muestra un mensaje de error.
- Al guardar correctamente, la lista de actividades se vuelve a renderizar y la actividad aparece en el módulo del área.
- La portada temática local se conserva como imagen SVG de datos, en lugar de usar una URL temporal `blob:` que desaparece al recargar.

**Nota:** los datos permanecen en el mismo navegador y perfil de navegador donde se creó la actividad. `localStorage` no sincroniza automáticamente información entre computadores o navegadores.


## Gestión de actividades (v8)

- Las actividades nuevas se guardan inicialmente como **Borrador**.
- El administrador de área puede publicar, iniciar, finalizar o cancelar actividades desde Mis actividades.
- El formulario permite guardar un enlace HTTP/HTTPS de encuesta; el enlace aparece en la ficha y en las tarjetas visibles para aprendices.
- Los paneles de aprendices muestran todas las actividades excepto las que están en Borrador.
- La inscripción solo está habilitada para actividades en estado **Publicada**.
- Los cambios y estados se conservan en el almacenamiento local del navegador.

## Organización de interfaces (edición)

- `app.html`: estructura compartida de la aplicación.
- `pages/interfaces/`: accesos de referencia para los cuatro perfiles y guía para ubicar cada vista.
- `assets/css/global.css`: estilos compartidos.
- `assets/css/admin-general.css`: estilos específicos del administrador general.
- `assets/css/admin-area.css`: estilos específicos del administrador de área.
- `assets/css/aprendiz-nuevo.css`: estilos específicos del aprendiz nuevo.
- `assets/css/aprendiz-antiguo.css`: estilos específicos del aprendiz antiguo.
- `assets/js/app.js`: motor de navegación y funciones que generan las vistas; consulta `pages/interfaces/LEEME-INTERFACES.md` para localizar cada función.

La aplicación mantiene un motor JavaScript común para no duplicar autenticación, permisos, almacenamiento y navegación. Las hojas de estilo sí están separadas por perfil.
