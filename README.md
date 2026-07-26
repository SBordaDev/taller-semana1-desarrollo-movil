# Credencial Lab

<img width="156.6" height="320" alt="WhatsApp Image 2026-07-25 at 10 03 27 PM" src="https://github.com/user-attachments/assets/d0c53228-f242-4a3c-aa17-12566f7ad6ac" />

<img width="156.6" height="320" alt="WhatsApp Image 2026-07-25 at 10 03 26 PM" src="https://github.com/user-attachments/assets/75ef005a-b18b-41aa-9285-b821c6989e84" />

<img width="156.6" height="320" alt="WhatsApp Image 2026-07-25 at 10 03 27 PM (1)" src="https://github.com/user-attachments/assets/e39da67a-9d29-4492-8be6-840694ed5154" />

<img width="156.6" height="320" alt="WhatsApp Image 2026-07-25 at 10 03 27 PM (2)" src="https://github.com/user-attachments/assets/9c87b26b-8586-4a13-b079-fe9af9f81ead" />

<img width="156.6" height="320" alt="WhatsApp Image 2026-07-25 at 10 03 27 PM (3)" src="https://github.com/user-attachments/assets/e3d06286-e56d-44d3-a14d-c48e3cd07c19" />


Aplicación móvil desarrollada con React Native y Expo que presenta una credencial profesional inspirada en un gafete de laboratorio científico. La aplicación implementa una arquitectura modular basada en componentes reutilizables, separación de responsabilidades y una interfaz interactiva que responde al movimiento físico del dispositivo.

## Características

- Tarjeta de perfil con avatar, nombre, rol y habilidades.
- Diseño inspirado en una credencial de laboratorio moderno.
- Animación 3D basada en el acelerómetro del dispositivo.
- Modo de lectura que bloquea la inclinación de la tarjeta mediante un toque.
- Diseño responsive compatible con Android e iOS.
- Arquitectura basada en componentes reutilizables y hooks personalizados.

## Tecnologías Utilizadas

- React Native
- Expo SDK 54
- TypeScript
- Expo Router
- Expo Sensors
- React Native Animated API

## Requisitos Previos

Antes de ejecutar el proyecto asegúrate de tener instalado:

- Node.js 18 o superior
- npm (incluido con Node.js)
- Expo Go en un dispositivo Android o iOS

## Instalación

Clona el repositorio:

```bash
git clone https://github.com/SBordaDev/taller-semana1-desarrollo-movil
cd mi-perfil
```

Instala las dependencias:

```bash
npm install
```

## Ejecución

Inicia el servidor de desarrollo:

```bash
npx expo start
```

Escanea el código QR con:

- Expo Go (Android)
- Cámara del iPhone (iOS)

El dispositivo móvil y el computador deben estar conectados a la misma red Wi-Fi.

## Arquitectura

El proyecto sigue una arquitectura modular inspirada en principios de Clean Architecture.

```
app/
components/
constants/
hooks/
styles/
types/
```

### Componentes

Los componentes visuales son responsables únicamente de la presentación de la información.

Ejemplos:

- `ProfileCard`
- `Avatar`
- `SkillPill`

### Hooks

Toda la lógica de negocio y comportamiento se encapsula en hooks personalizados.

- `useProfile`
  - Obtiene y administra la información del perfil.

- `useCardTilt`
  - Gestiona la interacción con el acelerómetro.
  - Controla la animación 3D de la tarjeta.
  - Permite activar y desactivar el modo de lectura.

### Estilos

Los estilos se encuentran desacoplados de los componentes utilizando archivos dedicados para facilitar el mantenimiento y la reutilización.

### Decisiones de diseño

- Separación clara entre lógica y presentación.
- Componentes reutilizables y altamente cohesivos.
- Uso de hooks para encapsular comportamiento.
- Diseño responsive mediante Flexbox.
- Compatibilidad multiplataforma utilizando `Platform.select`.
- Animaciones implementadas con la API nativa `Animated` de React Native para garantizar compatibilidad con Expo Go.

## Interacción

La tarjeta responde al movimiento físico del dispositivo utilizando el acelerómetro.

- Al inclinar el teléfono, la credencial rota en un espacio 3D.
- Al tocar la tarjeta, se activa el modo lectura, deshabilitando temporalmente el movimiento y regresando la credencial a una posición completamente plana.
- Un segundo toque reactiva la interacción con el acelerómetro.

## Posibles Mejoras

- Agregar iluminación dinámica que cambie según la inclinación de la tarjeta.
- Incorporar efecto de profundidad mediante desplazamiento (`translateX` y `translateY`).
- Soporte para modo oscuro utilizando el tema del sistema.
- Obtener la información del perfil desde una API REST.
- Añadir pruebas unitarias para componentes y hooks.
- Implementar accesibilidad mejorada (VoiceOver y TalkBack).
