# 🎬 Mubee Dashboard

Dashboard de películas construido con Angular 20 y la API de The Movie Database (TMDB).

## 🚀 Características

- ✅ Listado de películas populares, mejor valoradas, en cines y próximos estrenos
- ✅ Buscador de películas en tiempo real
- ✅ Vista detallada con información completa (rating, sinopsis, presupuesto, productoras, etc.)
- ✅ Diseño responsive estilo Netflix
- ✅ Paginación
- ✅ Desarrollado con Angular 20 (Signals, Standalone Components)

## 📋 Requisitos previos

- Node.js 20 o superior
- npm o yarn
- Cuenta en [The Movie Database (TMDB)](https://www.themoviedb.org/)

## 🔧 Instalación

1. **Clonar el repositorio:**

```bash
git clone https://github.com/tu-usuario/movies-dashboard.git
cd movies-dashboard
```

2. **Instalar dependencias:**

```bash
npm install
```

3. **Configurar variables de entorno:**

Copia el archivo `.env.example` y renómbralo a `.env`:

```bash
cp .env.example .env
```

4. **Obtener API Key de TMDB:**

   - Ve a [https://www.themoviedb.org/](https://www.themoviedb.org/)
   - Crea una cuenta gratuita
   - Ve a **Settings → API**
   - Solicita una API key (elige "Developer")
   - Copia tu API Key (v3 auth)

5. **Editar el archivo .env:**

Abre el archivo `.env` y reemplaza `your_api_key_here` con tu API key real:

```env
TMDB_API_KEY=tu_api_key_real_aqui
TMDB_API_URL=https://api.themoviedb.org/3
TMDB_IMAGE_URL=https://image.tmdb.org/t/p
```

## 🎯 Uso

**Modo desarrollo:**

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200`

**Build para producción:**

```bash
npm run build
```

Los archivos compilados estarán en el directorio `dist/`

## 📁 Estructura del proyecto

```
movies-dashboard/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── movie-list/
│   │   │   ├── movie-card/
│   │   │   └── movie-detail/
│   │   ├── models/
│   │   │   └── movie.ts
│   │   ├── services/
│   │   │   └── movies.service.ts
│   │   └── app.routes.ts
│   └── environments/
│       └── environment.example.ts
├── .env.example
├── .gitignore
├── set-env.js
└── README.md
```

## 🔒 Seguridad

⚠️ **IMPORTANTE:** Nunca subas tu archivo `.env` con tu API key real a GitHub. El archivo `.gitignore` está configurado para ignorar este archivo automáticamente.

Si accidentalmente subes tu API key:

1. Revoca inmediatamente la API key en TMDB
2. Genera una nueva API key
3. Actualiza tu archivo `.env` local
4. Considera usar `git-secrets` para prevenir futuros commits accidentales

## 🛠️ Tecnologías utilizadas

- **Angular 20** - Framework principal
- **TypeScript 5.8** - Lenguaje de programación
- **RxJS** - Programación reactiva
- **TMDB API** - Datos de películas
- **Signals** - Gestión de estado reactivo

## 📝 Notas

- Este proyecto usa **Signals** de Angular 20 para gestión de estado reactivo
- Todos los componentes son **standalone** (sin NgModules)
- La aplicación está en español (`es-ES`)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📧 Contacto

Tu Nombre - [@tu_twitter](https://twitter.com/tu_twitter)

Link del proyecto: [https://github.com/tu-usuario/movies-dashboard](https://github.com/tu-usuario/movies-dashboard)

## 🙏 Agradecimientos

- [The Movie Database (TMDB)](https://www.themoviedb.org/) por proporcionar la API
- [Angular](https://angular.dev/) por el framework
