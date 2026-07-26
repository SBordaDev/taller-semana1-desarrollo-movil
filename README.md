# 🔬 Credencial Lab - React Native (Expo)

Una aplicación móvil desarrollada con React Native y Expo que renderiza una tarjeta de perfil profesional inspirada en un gafete de laboratorio científico moderno.

## 🛠 Tecnologías Utilizadas
* **Framework:** React Native
* **Entorno:** Expo (SDK 54)
* **Lenguaje:** TypeScript
* **Enrutamiento:** Expo Router

## 📋 Requisitos Previos
* Node.js (v18 o superior)
* Aplicación **Expo Go** instalada en tu dispositivo móvil (iOS/Android).

## 🚀 Instalación y Ejecución

1. **Clonar/Descargar el repositorio.**
2. **Instalar dependencias:**
   \`\`\`bash
   npm install
   # o utilizando yarn: yarn install
   \`\`\`
3. **Ejecutar el servidor de desarrollo:**
   \`\`\`bash
   npx expo start
   \`\`\`
4. **Abrir en Expo Go:**
   * Abre la app de cámara en iOS o escanea desde la app Expo Go en Android utilizando el código QR que aparece en la terminal.
   * *Asegúrate de estar en la misma red Wi-Fi.*

## 🏗 Arquitectura y Decisiones de Diseño
El proyecto sigue principios de Clean Architecture adaptados a React Native:
* **Separación por Dominios Tecnológicos:** Componentes, Hooks, Estilos y Tipos están segregados para garantizar alta cohesión y bajo acoplamiento.
* **Componentes Tontos (Dumb Components):** `Avatar` y `SkillPill` no manejan estado, haciéndolos 100% predecibles y testeables.
* **Inversión de Dependencias (UI):** La obtención de datos ocurre en el hook `useProfile`, manteniendo a `ProfileCard` agnóstico de dónde proviene la información (API vs Mock).
* **UI Responsiva y Multiplataforma:** Se utilizan flexbox, porcentajes para el ancho y `Platform.select` para manejar las diferencias nativas de renderizado de sombras entre iOS (Shadow) y Android (Elevation).

## 🔮 Posibles Mejoras Futuras
* Implementar animaciones con `react-native-reanimated` (ej. efecto 3D al inclinar el teléfono).
* Agregar soporte para Modo Oscuro detectando el `colorScheme` del sistema.
* Integración con una API REST real mediante React Query.