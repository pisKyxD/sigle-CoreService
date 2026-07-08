# Sigle-CoreService

Microservicio central del sistema SIGLE. Maneja usuarios/roles, establecimientos de la red asistencial, configuración de notificaciones y el dashboard de métricas generales.

> Migrado desde Spring Boot (Java) a Node.js / Express / Sequelize.

## Stack

- Node.js 20
- Express 4
- Sequelize + MySQL2
- axios (consulta métricas a ListasService y CitasService)
- Eureka (registro de servicio)
- Jest + Supertest (testing)
- pnpm (gestor de paquetes)

## Requisitos

- Node.js 20+
- pnpm (`npm install -g pnpm`)
- MySQL corriendo, con la base de datos creada (Sequelize la sincroniza sola al levantar el servicio)

## Variables de entorno

Copiar `.env.example` a `.env`:

```env
PORT=8080
DB_HOST=localhost
DB_PORT=3306
DB_NAME=db_coreservice
DB_USER=root
DB_PASSWORD=tu_password

LISTAS_SERVICE_URL=http://localhost:8081
CITAS_SERVICE_URL=http://localhost:10000

EUREKA_HOST=localhost
EUREKA_PORT=8761
INSTANCE_HOST=localhost
```

## Instalación

```bash
pnpm install
pnpm dev
```

Disponible en `http://localhost:8080`

## Docker

```bash
docker build -t sigle-core-service .
docker run -p 8080:8080 sigle-core-service
```

## Endpoints

### Auth / Usuarios
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/auth/usuario/:uid` | Obtener usuario por UID de Firebase |
| POST | `/api/auth/usuario` | Obtener o crear usuario (se llama en cada login desde el Front) |
| PUT | `/api/auth/usuario/:id/rol` | Cambiar rol del usuario |

### Establecimientos
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/establecimientos` | Listar activos |
| GET | `/api/establecimientos/:id` | Obtener por ID |
| POST | `/api/establecimientos` | Crear |
| DELETE | `/api/establecimientos/:id` | Borrado lógico |

### Notificaciones (config)
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/notificaciones/config` | Listar configuraciones activas |
| GET | `/api/notificaciones/config/:id` | Obtener por ID |
| PUT | `/api/notificaciones/config/:id/estado` | Activar o desactivar canal |

### Dashboard
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/dashboard/metricas` | Métricas generales (consulta ListasService y CitasService, con fallback si alguno no responde) |

## Roles de usuario

`obtenerOCrearUsuario` se llama en cada login desde el Front (`POST /api/auth/usuario`). Si el usuario no existe, se crea con el rol que corresponda:

| Rol | Cómo se asigna |
|---|---|
| `PACIENTE` | Rol por defecto para cualquier correo que no coincida con los dominios corporativos |
| `MEDICO` | Automático si el email termina en `@rednorte-medico.com` |
| `ADMINISTRATIVO` | Se asigna manualmente vía `PUT /api/auth/usuario/:id/rol` (ver nota abajo) |
| `DIRECCION` | Se asigna manualmente vía `PUT /api/auth/usuario/:id/rol` |

> **Nota:** existe una constante `DOMINIO_ADMIN = '@rednorte-admin.com'` reservada en `authService.js` para replicar la misma lógica automática que ya tiene `MEDICO`, pero la detección automática de administradores por dominio todavía está en desarrollo — por ahora `ADMINISTRATIVO`/`DIRECCION` se asignan a mano con el endpoint de cambio de rol.

El Front nunca decide el rol por su cuenta: siempre confía en el valor que retorna este servicio.

## Patrones

**Service + modelo Sequelize:** cada entidad (`Usuario`, `Establecimiento`, `NotificacionConfig`) tiene su propio servicio con la lógica de negocio, separado del controller.

**Borrado lógico:** los establecimientos no se eliminan de la BD, se marca `activo = false` para conservar el historial.

**Resiliencia del dashboard:** `dashboardService.obtenerMetricas()` consulta ListasService y CitasService por separado; si alguno falla o no responde, se retorna `'no disponible'` para esa parte en vez de que falle todo el endpoint.

## Tests

```bash
pnpm test
```

Corre con Jest + Supertest, usando mocks del modelo Sequelize (no requiere BD real).

### Tests con Docker

```bash
docker build -f Dockerfile.test -t core-tests .
docker run --rm core-tests
```

## Health
GET http://localhost:8080/actuator/health

## Estructura
src/
├── app.js
├── index.js
├── config/
│   ├── database.js
│   └── eureka.js
├── controllers/
│   ├── authController.js
│   ├── dashboardController.js
│   ├── establecimientoController.js
│   └── notificacionConfigController.js
├── models/
│   ├── Usuario.js
│   ├── Establecimiento.js
│   └── NotificacionConfig.js
├── routes/
│   ├── auth.js
│   ├── dashboard.js
│   ├── establecimientos.js
│   └── notificaciones.js
└── services/
├── authService.js            # obtenerOCrearUsuario, cambiarRol, detección de dominio MEDICO
├── dashboardService.js       # llama a ListasService y CitasService vía axios
├── establecimientoService.js
└── notificacionConfigService.js