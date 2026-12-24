# BYRALVJ

Sitio web corporativo de BYRALVJ — Build Your Reality. Advance Life. — construido con React, Vite y Bun.

## Desarrollo local

Requiere [Bun](https://bun.sh/).

```sh
bun install --frozen-lockfile
bun run dev
```

Para comprobar la compilación de producción:

```sh
bun run build
```

## Despliegue en Dokploy

El proyecto incluye un `Dockerfile` multi-stage. Bun instala las dependencias y compila la aplicación; Nginx sirve los archivos estáticos y admite rutas de la SPA. El contenedor escucha en el puerto `4444`.

1. Crea una aplicación en Dokploy desde el repositorio.
2. Selecciona el método de build **Dockerfile** y usa la raíz del repositorio como contexto.
3. Configura el puerto del contenedor como **4444**.
4. Despliega la aplicación.
5. En **Domains**, añade tu dominio y selecciona el puerto `4444` como puerto del contenedor. Activa HTTPS/Let's Encrypt en Dokploy para ese dominio.

No hace falta configurar un puerto público en el contenedor: Dokploy enruta el dominio y gestiona el acceso HTTPS. No se requiere Docker Compose.
