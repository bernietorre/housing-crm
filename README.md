# MUTTUO CRM

Sistema funcional inicial para seguimiento de créditos hipotecarios con autenticación, roles, permisos, expedientes y pipeline operativo.

## Arquitectura de carpetas

```
.
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── app/
│   │   ├── (auth)/login
│   │   ├── (app)/dashboard
│   │   ├── (app)/expedientes
│   │   ├── (app)/operaciones
│   │   ├── (app)/pipeline
│   │   └── api/
│   ├── components/
│   ├── lib/
│   └── server/
├── docker-compose.yml
├── Dockerfile
└── .env.example
```

## Requisitos

- Node.js 20+
- Docker + Docker Compose

## Configuración rápida

```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

## Docker Compose

```bash
docker compose up --build
```

La app estará en http://localhost:3000.

## Seed

El seed crea:

- Superuser: Bernardo Torre (configurable por `SUPERUSER_EMAIL`/`SUPERUSER_PASSWORD`)
- 3 advisors, 2 oficinas
- 4 bancos con productos
- 20 expedientes con operaciones y operación principal
- Tareas vencidas/por vencer, autorizaciones por vencer, avalúos retrasados y firmas próximas

## Autenticación y permisos

- NextAuth.js con Credentials + JWT.
- Middleware global bloquea rutas privadas.
- Validación server-side con Zod.
- RBAC en `/src/server/rbac.ts` con filtros por `ownerUserId`.

### Reglas clave

- Advisors solo ven expedientes con operaciones propias.
- Advisors no pueden reasignar owner ni acceder a catálogos de oficinas/usuarios.
- Superuser ve todo y puede reasignar owners.

## Endpoints principales

- `GET /api/expedientes?q=` búsqueda global expedientes (nombre, teléfono, correo, RFC, folio).
- `POST /api/expedientes` crea expediente.
- `GET /api/operaciones` operaciones filtradas por permisos.
- `PATCH /api/operaciones/:id` actualiza etapa y operación principal.
- `GET /api/exports?type=operaciones|expedientes` exportación CSV.

## Query params importantes

- `?metric=colocacion-mes` filtros desde dashboard.
- `?stage=2` filtro de pipeline por etapa.
- `?bankId=` filtro por banco.

## Reset password

Crea usuario en `/api/catalogs/users` (superuser). Puedes ajustar el hash en base de datos o implementar un reset usando `PasswordResetToken`.

## Notas de seguridad

- Soft delete (`deletedAt`) en entidades.
- Audit log en operaciones sensibles.
- Rate limiting básico en login.

## Pruebas mínimas sugeridas

- Login con superuser y advisor.
- Verificar que advisor solo ve expedientes propios.
- Exportación CSV con distintos roles.
- Cambiar operación principal en endpoint.
