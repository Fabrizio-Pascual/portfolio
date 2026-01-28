# 🚀 Portafolio de Fabrizio Pascual

Portafolio profesional desarrollado con Next.js 14, React 18 y Tailwind CSS.

## 📋 Características

- ✅ Diseño moderno y responsive
- ✅ Animaciones suaves
- ✅ Secciones: Hero, Sobre mí, Proyectos, Skills, Contacto
- ✅ Links funcionales a LinkedIn, GitHub y proyectos
- ✅ Descarga de CV en PDF
- ✅ Optimizado para SEO
- ✅ Dark mode automático según preferencias del sistema

## 🛠️ Tecnologías

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Vercel (deployment)

## 📦 Instalación y Ejecución Local

1. Instala las dependencias:
```bash
npm install
```

2. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## 🌐 Deploy en Vercel (Recomendado)

### Opción 1: Deploy desde GitHub (Más fácil)

1. **Sube el proyecto a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

2. **Deploy en Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Haz clic en "New Project"
   - Importa tu repositorio de GitHub
   - Vercel detectará automáticamente Next.js
   - Haz clic en "Deploy"
   - ¡Listo! Tu portafolio estará en línea en segundos

### Opción 2: Deploy directo con Vercel CLI

1. **Instala Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login en Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Deploy a producción:**
   ```bash
   vercel --prod
   ```

## 📝 Personalización

### Actualizar información personal

Edita el archivo `app/page.tsx` para cambiar:
- Texto del hero
- Descripción personal
- Proyectos
- Skills
- Información de contacto

### Actualizar CV

Reemplaza el archivo `public/CV_Fabrizio_Pascual.pdf` con tu CV actualizado.

### Cambiar colores

Edita `tailwind.config.ts` y `app/globals.css` para personalizar la paleta de colores.

## 📱 Estructura del Proyecto

```
portfolio-fabrizio/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página principal (portafolio)
│   └── globals.css         # Estilos globales
├── public/
│   └── CV_Fabrizio_Pascual.pdf  # CV para descarga
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 🎨 Características del Diseño

- **Navegación fija:** Menú que permanece visible al hacer scroll
- **Hero animado:** Entrada suave de elementos
- **Proyectos destacados:** Cards con hover effects
- **Skills organizadas:** Grid con categorías
- **Contacto:** Información completa y accesible
- **Footer:** Créditos y tecnologías usadas

## 🔗 Links

- **Demo:** [Tu URL en Vercel]
- **GitHub:** [https://github.com/Fabrizio-Pascual](https://github.com/Fabrizio-Pascual)
- **LinkedIn:** [https://www.linkedin.com/in/fabrizio-pascual-3122393a8/](https://www.linkedin.com/in/fabrizio-pascual-3122393a8/)

## 📄 Licencia

© 2025 Fabrizio Pascual. Todos los derechos reservados.

---

Hecho con ❤️ usando Next.js, React y Tailwind CSS
