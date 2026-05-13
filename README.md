# API Testing con Playwright

Proyecto de automatización de pruebas de API usando Playwright y TypeScript. El proyecto implementa un patrón de **Service Object** para organizar las llamadas a los endpoints, separando la lógica de los servicios de los casos de prueba.

---

## Tecnologias

| Herramienta | Version | Descripcion |
|---|---|---|
| [Playwright](https://playwright.dev/) | ^1.60.0 | Framework de testing (API + UI) |
| TypeScript | via `@types/node` | Tipado estático |
| Node.js types | ^25.7.0 | Tipos para Node |
| dotenv | ^17.4.2 | Variables de entorno |

---

## Estructura del proyecto

```
apiTesting/
├── src/
│   ├── services/
│   │   └── AutenticacionService.ts   # Clase de servicio para el módulo de auth
│   └── tests/
│       └── Login.spec.ts             # Casos de prueba de Login
├── playwright.config.ts              # Configuración de Playwright
├── tsconfig.json                     # Configuración de TypeScript
├── package.json
└── README.md
```

---

## Instalacion

### 1. Clonar el repositorio e instalar dependencias

```bash
npm install
```

### 2. Instalar los browsers de Playwright (si no están instalados)

```bash
npx playwright install
```

---

## Configuracion

### TypeScript (`tsconfig.json`)

- **module**: `nodenext`
- **target**: `esnext`
- **strict**: `true`
- Source maps y declaration maps habilitados

### Playwright (`playwright.config.ts`)

| Opcion | Valor |
|---|---|
| `testDir` | `./src/tests` |
| `fullyParallel` | `true` |
| `reporter` | `html` |
| `retries` (CI) | `2` |
| `workers` (CI) | `1` |
| Browser activo | Chromium |

---

## Ejecutar los tests

```bash
# Correr todos los tests
npx playwright test

# Correr un archivo de tests especifico
npx playwright test src/tests/Login.spec.ts

# Abrir el reporte HTML tras la ejecucion
npx playwright show-report

# Correr en modo UI (interfaz visual)
npx playwright test --ui
```

---

## API bajo prueba

**Base URL:** `https://homebanking-demo.onrender.com`

### Endpoint: `POST /auth/login`

Inicia sesion con credenciales de usuario.

**Request:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Headers:**
```
Content-Type: application/json
Accept: application/json
```

**Respuesta exitosa (200):**
```json
{
  "exito": true,
  "mensaje": "Sesión iniciada exitosamente",
  "token": "<JWT>",
  "username": "string",
  "name": "string"
}
```

**Respuesta con error (401):**
```json
{
  "exito": false,
  "error": "CREDENCIALES_INVALIDAS",
  "mensaje": "Usuario o contraseña incorrectos"
}
```

---

## Casos de prueba

### `Login.spec.ts` — Plan De Pruebas Login

| # | Test | Descripcion | Status esperado |
|---|---|---|---|
| 1 | Realizar Login Exitoso | Login con credenciales validas (`julian9` / `julian123`) | `200 OK` |
| 2 | Intentar Realizar Login con user inexistente | Login con usuario que no existe | `401 Unauthorized` |

#### Validaciones aplicadas

**Test 1 - Login exitoso:**
- Status `200`
- `body.mensaje === "Sesión iniciada exitosamente"`
- Contrato: el body tiene exactamente 5 propiedades
- Tipos: `exito` (Boolean), `mensaje` (String), `token` (String), `username` (String), `name` (String)

**Test 2 - Usuario inexistente:**
- Status `401`
- `body.mensaje === "Usuario o contraseña incorrectos"`
- `body.error === "CREDENCIALES_INVALIDAS"`
- `body.exito === false`
- Contrato: el body tiene exactamente 3 propiedades
- Tipos: `exito` (Boolean), `error` (String), `mensaje` (String)

---

## Patron Service Object

Los servicios encapsulan la configuracion HTTP (URL base, headers, metodo) y exponen métodos por cada operacion de la API. Los tests solo llaman esos metodos e inspeccionan la respuesta.

```
AutenticacionService
└── iniciarSesion(username, password) → APIResponse
```

Esto permite reutilizar la logica de cada endpoint en multiples tests sin repetir codigo.

---

## Variables de entorno

El proyecto tiene `dotenv` instalado para soporte de archivos `.env`. Para usarlo, descomentar en `playwright.config.ts`:

```ts
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });
```

Luego crear un archivo `.env` en la raiz:

```
BASE_URL=https://homebanking-demo.onrender.com
```
