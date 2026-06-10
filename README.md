# EmprenderIA Móvil

Aplicación móvil creada con Expo y React Native para consumir la API REST del backend de EmprendeIA.

## Qué incluye

- Inicio de sesión y registro con la API de backend
- Pantalla de lista de proyectos
- Creación de proyectos
- Detalle del proyecto y generación de BMC
- Sincronización offline con cola de acciones pendientes
- Almacenamiento local con `AsyncStorage`
- Arquitectura con navegación (`react-navigation`) y contexto de autenticación

## Instalación

1. Instala dependencias:
   ```bash
   npm install
   ```
2. Ejecuta la app:
   ```bash
   npm start
   ```
3. Abre en Expo Go o en un emulador Android/iOS.

## Endpoints usados

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/{id}`
- `POST /api/projects/{id}/generate-bmc`

## Configurar la URL de la API

Edita `src/services/api.ts` y reemplaza `API_URL` con la dirección de tu backend.

- Para Android emulador: `http://10.0.2.2:5246/api`
- Para iOS o dispositivo físico: usa la IP del equipo, por ejemplo `http://192.168.x.x:5246/api`

## Estructura principal

- `App.tsx` — navegación y proveedor de autenticación
- `src/context/AuthContext.tsx` — contexto de sesión y sincronización offline
- `src/screens/LoginScreen.tsx`
- `src/screens/RegisterScreen.tsx`
- `src/screens/ProjectListScreen.tsx`
- `src/screens/CreateProjectScreen.tsx`
- `src/screens/ProjectDetailScreen.tsx`
- `src/services/api.ts` — llamadas a la API REST
- `src/storage/localStore.ts` — almacena token, proyectos y acciones pendientes
- `src/notifications/push.ts` — plantilla para notificaciones push

## Cómo probar offline

1. Crea un proyecto sin conexión.
2. La app guardará la acción en la cola local.
3. Cuando vuelvas a tener conexión, la app sincronizará las acciones pendientes automáticamente.

## Publicación

1. Registra tu app en Expo o usa `eas build`.
2. Genera builds:
   - Android: `eas build --platform android`
   - iOS: `eas build --platform ios`
3. Sigue la guía de Expo para subir a Google Play y App Store.

> Recuerda configurar los assets en `app.json` antes de publicar.
