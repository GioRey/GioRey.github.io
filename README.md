# GioRey — Portafolio Personal (HTML5 & CSS3)

Portafolio profesional de **Jeovani Reyes (GioRey)**, Senior Full Stack & Mobile Developer, desplegado en [giorey.github.io](https://giorey.github.io/).

## Características

- **100% HTML5 y CSS3 puro**: sin dependencias de React, Vite, Tailwind ni JavaScript.
- **Diseño oscuro moderno**: estética slate/cyan/blue con efecto *glassmorphism*, orbes ambientales animados, tarjeta de perfil `developer_profile.dart` y línea de tiempo responsiva.
- **Interactividad sin JS**:
  - Menú móvil desplegable controlado por CSS (`checkbox`).
  - Filtros de categoría en el portafolio (`Todos`, `Mobile`, `Web`, `Open Source`) mediante selectores CSS (`radio`).
  - Navegación con desplazamiento suave (`scroll-behavior: smooth`).
- **Apps en línea destacadas**: incluye las nuevas releases en Google Play (**Horóscopo Diario** y **aDogtame: Adopción y Rescate**), apps móviles publicadas (**ARI**, **One Elite**, **Loma Taurina**, **Talento Hits**, **Don Willy**) y paquetes open source en `pub.dev` y GitHub.
- **Verificación de AdMob**: mantiene `app-ads.txt` en la raíz del sitio.

## Estructura del proyecto

```text
.
├── index.html                  # Documento principal semántico
├── app-ads.txt                 # Verificación Google AdMob en raíz
├── css/
│   ├── variables.css           # Tokens de diseño (colores, tipografía, radios, sombras)
│   ├── base.css                # Reset, tipografía base, animaciones y utilidades
│   ├── layout.css              # Navegación, hero, grids responsivos, timeline y footer
│   └── components.css          # Botones, badges, tarjeta de código, filtros y cards
├── images/                     # Recursos gráficos de proyectos y Open Graph
├── tests/
│   └── validate-site.test.mjs  # Pruebas automatizadas de integridad HTML/CSS y enlaces
└── .github/workflows/
    └── deploy.yml              # Despliegue estático automático en GitHub Pages
```

## Vista previa local

Puedes abrir `index.html` directamente en tu navegador o servir el directorio localmente con:

```bash
python3 -m http.server 8080
```

## Pruebas

Para ejecutar la suite de validación (requiere Node.js 18+, sin dependencias externas):

```bash
node --test tests/validate-site.test.mjs
```

## Registro de cambios

- **Banners oficiales de las nuevas apps**: se integraron `images/horoscopo_1024x500.png` y `images/adogtame_1024x500.png` en las tarjetas de **Horóscopo Diario** y **aDogtame: Adopción y Rescate**.
- **Migración a HTML5 y CSS3 puro**: se eliminaron React, Vite, Tailwind CSS, ESLint, `package.json`, `dist/` y la plantilla legacy de `assets/`.
- **Nuevas apps en release**: se agregaron referencias directas a Google Play para **Horóscopo Diario** (`com.giorey.horoscopodiario`) y **aDogtame: Adopción y Rescate** (`com.giorey.aDogtame`), además de las aplicaciones móviles ya publicadas.
- **Despliegue estático simplificado**: se actualizó `.github/workflows/deploy.yml` para publicar la raíz directamente en GitHub Pages y se movió `app-ads.txt` a la raíz.
