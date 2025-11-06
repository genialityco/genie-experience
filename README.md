# 🧞‍♂️ Genie Experience - AI Photo Transformation

Una experiencia interactiva mágica que transforma tu foto usando IA (Gemini). ¡Sopla para liberar al genio, pide tu deseo, toma tu foto y revela tu transformación!

## ✨ Características

- 🎤 **Detección de soplido** con micrófono en tiempo real
- 📸 **Captura de cámara** integrada
- 🤖 **Generación de imagen con IA** usando Google Gemini
- 🏖️ **Efecto de arena** para revelar la imagen transformada
- 🎨 **Diseño moderno y responsivo** con animaciones suaves

## 🚀 Configuración Rápida

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Firebase Cloud Function

1. Despliega tu función `processGoatShotHttp` en Firebase Functions
2. Crea un archivo `.env` en la raíz del proyecto:

```bash
VITE_FIREBASE_FUNCTION_URL=https://us-central1-tu-proyecto.cloudfunctions.net/processGoatShotHttp
```

**Nota:** 
- Puedes copiar `.env.example` como plantilla
- Reemplaza `tu-proyecto` con el ID de tu proyecto de Firebase
- La función debe estar desplegada y accesible públicamente

### 3. Ejecutar en desarrollo

```bash
npm run dev
```

## 🛠️ Stack Tecnológico

- **React 19** con TypeScript
- **Vite** para build y dev server
- **Firebase Cloud Functions** con Gemini API para transformación de imágenes
- **Web Audio API** para detección de soplido
- **Canvas API** para manipulación de imágenes
- **MediaDevices API** para acceso a cámara

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
