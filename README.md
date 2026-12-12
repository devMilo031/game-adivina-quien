# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Variables de entorno

Este proyecto es una SPA y **no necesita variables de entorno**: el código no lee
ninguna variable (`import.meta.env`) y no se requiere ninguna API externa.

Los archivos `.env` están ignorados por Git. No se debe añadir ningún secreto a este
repositorio; si en el futuro se necesita una API real, debe consumirse desde un
backend o función serverless, nunca desde el cliente.
