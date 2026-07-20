[1mdiff --git a/backend/package-lock.json b/backend/package-lock.json[m
[1mindex c57180d..288d550 100644[m
[1m--- a/backend/package-lock.json[m
[1m+++ b/backend/package-lock.json[m
[36m@@ -9,6 +9,7 @@[m
       "version": "1.0.0",[m
       "license": "ISC",[m
       "dependencies": {[m
[32m+[m[32m        "@google/generative-ai": "^0.24.1",[m
         "cors": "^2.8.5",[m
         "dotenv": "^16.4.7",[m
         "express": "^4.21.2"[m
[36m@@ -463,6 +464,15 @@[m
         "node": ">=18"[m
       }[m
     },[m
[32m+[m[32m    "node_modules/@google/generative-ai": {[m
[32m+[m[32m      "version": "0.24.1",[m
[32m+[m[32m      "resolved": "https://registry.npmjs.org/@google/generative-ai/-/generative-ai-0.24.1.tgz",[m
[32m+[m[32m      "integrity": "sha512-MqO+MLfM6kjxcKoy0p1wRzG3b4ZZXtPI+z2IE26UogS2Cm/XHO+7gGRBh6gcJsOiIVoH93UwKvW4HdgiOZCy9Q==",[m
[32m+[m[32m      "license": "Apache-2.0",[m
[32m+[m[32m      "engines": {[m
[32m+[m[32m        "node": ">=18.0.0"[m
[32m+[m[32m      }[m
[32m+[m[32m    },[m
     "node_modules/@types/body-parser": {[m
       "version": "1.19.6",[m
       "resolved": "https://registry.npmjs.org/@types/body-parser/-/body-parser-1.19.6.tgz",[m
[1mdiff --git a/backend/package.json b/backend/package.json[m
[1mindex 51ec87a..301d2f3 100644[m
[1m--- a/backend/package.json[m
[1m+++ b/backend/package.json[m
[36m@@ -12,6 +12,7 @@[m
   "author": "",[m
   "license": "ISC",[m
   "dependencies": {[m
[32m+[m[32m    "@google/generative-ai": "^0.24.1",[m
     "cors": "^2.8.5",[m
     "dotenv": "^16.4.7",[m
     "express": "^4.21.2"[m
[1mdiff --git a/backend/src/index.ts b/backend/src/index.ts[m
[1mindex fce03d1..55ab073 100644[m
[1m--- a/backend/src/index.ts[m
[1m+++ b/backend/src/index.ts[m
[36m@@ -2,6 +2,7 @@[m [mimport cors from "cors";[m
 import dotenv from "dotenv";[m
 import express from "express";[m
 import healthRouter from "./routes/health";[m
[32m+[m[32mimport architectureRouter from "./routes/architecture";[m
 [m
 dotenv.config();[m
 [m
[36m@@ -17,11 +18,13 @@[m [mapp.use([m
 app.use(express.json());[m
 [m
 app.use("/api", healthRouter);[m
[32m+[m[32mapp.use("/api/architecture", architectureRouter);[m
 [m
 app.get("/", (_req, res) => {[m
   res.json({[m
     message: "CloudArchitect AI API",[m
     healthCheck: "/api/health",[m
[32m+[m[32m    generateArchitecture: "/api/architecture/generate",[m
   });[m
 });[m
 [m
