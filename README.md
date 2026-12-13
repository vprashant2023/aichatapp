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

For a Linux Node.js App Service, set the app's startup command to `npm start`
in **Settings > Configuration > General settings**, then save and restart the
app. The deployment workflow builds the app and deploys its source and server.
