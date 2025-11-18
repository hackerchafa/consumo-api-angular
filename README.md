# ConsumoApiAngular

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.8.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

### Ejecutar la aplicación y la API local (json-server)

Para desarrollar y probar la aplicación con la API REST local (json-server) sigue estos pasos:

- Levanta el servidor de la API (json-server) desde la raíz del proyecto donde está `db.json`:

```powershell
npx json-server --watch db.json --port 3000
```

Esto expondrá la API en `http://localhost:3000/usuarios`.

- En otra terminal, arranca la aplicación Angular (usa `npm start` que ejecuta `ng serve`):

```powershell
npm start
```

Abre `http://localhost:4200/` en el navegador para ver la app. La app realizará peticiones HTTP (GET, POST, PUT, DELETE) a `http://localhost:3000/usuarios`.

Si necesitas instalar json-server localmente puedes usar:

```powershell
npm install --save-dev json-server
# o instalar globalmente
npm install -g json-server
```

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
