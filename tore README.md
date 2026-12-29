[1mdiff --git a/README.md b/README.md[m
[1mindex 864cd4c..d937833 100644[m
[1m--- a/README.md[m
[1m+++ b/README.md[m
[36m@@ -14,4 +14,3 @@[m [mThe React Compiler is not enabled on this template because of its impact on dev[m
 ## Expanding the Oxlint configuration[m
 [m
 If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.[m
[31m-# PetMania[m
[1mdiff --git a/index.html b/index.html[m
[1mindex 85bf53f..698c482 100644[m
[1m--- a/index.html[m
[1m+++ b/index.html[m
[36m@@ -4,7 +4,7 @@[m
     <meta charset="UTF-8" />[m
     <link rel="icon" type="image/svg+xml" href="/favicon.svg" />[m
     <meta name="viewport" content="width=device-width, initial-scale=1.0" />[m
[31m-    <title>petmania</title>[m
[32m+[m[32m    <title>petshop</title>[m
   </head>[m
   <body>[m
     <div id="root"></div>[m
[1mdiff --git a/package.json b/package.json[m
[1mindex 17670b9..93b058e 100644[m
[1m--- a/package.json[m
[1m+++ b/package.json[m
[36m@@ -1,5 +1,5 @@[m
 {[m
[31m-  "name": "petmania",[m
[32m+[m[32m  "name": "petshop",[m
   "private": true,[m
   "version": "0.0.0",[m
   "type": "module",[m
[36m@@ -12,11 +12,9 @@[m
   "dependencies": {[m
     "@fontsource/anton": "^5.3.1",[m
     "@tailwindcss/vite": "^4.3.5",[m
[31m-    "anton": "^0.0.1",[m
[31m-    "anyon": "^0.0.0",[m
[31m-    "font": "^0.0.4",[m
     "react": "^19.3.1",[m
     "react-dom": "^19.3.1",[m
[32m+[m[32m    "react-router-dom": "^7.18.8",[m
     "tailwindcss": "^4.3.5"[m
   },[m
   "devDependencies": {[m
[1mdiff --git a/src/index.css b/src/index.css[m
[1mindex e37f604..885a423 100644[m
[1m--- a/src/index.css[m
[1m+++ b/src/index.css[m
[36m@@ -1,5 +1,6 @@[m
[32m+[m[32m@import "@fontsource/anton";[m
 @import "tailwindcss";[m
 [m
 @theme {[m
[31m-  --font-anton: "Anton", sans-serif;[m
[32m+[m[32m    --font-anton: "Anton", sans-serif;[m
 }[m
\ No newline at end of file[m
[1mdiff --git a/src/main.jsx b/src/main.jsx[m
[1mindex 0ccbc79..ba5fb82 100644[m
[1m--- a/src/main.jsx[m
[1m+++ b/src/main.jsx[m
[36m@@ -1,11 +1,18 @@[m
 import { StrictMode } from 'react'[m
 import { createRoot } from 'react-dom/client'[m
 import './index.css'[m
[31m-import Login from './router/login'[m
[31m-import '@fontsource/anton'[m
[32m+[m[32mimport { createBrowserRouter, RouterProvider } from 'react-router-dom'[m
[32m+[m
[32m+[m[32mimport Cadastro from './section/Cadastro.jsx'[m
[32m+[m[32mimport Login from './section/Login.jsx'[m
[32m+[m
[32m+[m[32mconst router = createBrowserRouter([[m
[32m+[m[32m  { path: '/', element: <Cadastro /> },[m
[32m+[m[32m  { path: '/login', element: <Login /> },[m
[32m+[m[32m])[m
 [m
 createRoot(document.getElementById('root')).render([m
   <StrictMode>[m
[31m-    <Login />[m
[32m+[m[32m      <RouterProvider router={router} />[m
   </StrictMode>,[m
 )[m
