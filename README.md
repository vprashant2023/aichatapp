# Orbit — AI Chat

A lightweight React chat UI built with Vite. It includes a responsive layout,
prompt suggestions, and a local demo response so you can explore the interface
without an API key.

## Run locally

```sh
npm install
npm run dev
```

To create a production build, run `npm run build`.

The demo responses are generated in the browser. Connect an AI provider in
`src/App.jsx` to enable live answers.

## Azure App Service

The GitHub Actions workflow builds and deploys the app to Azure App Service.
