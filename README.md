# Arquetipo NestJs para APIs REST

## Que incluye este arquetipo

- Framework Nest 11
- Módulo Health
  - /api/health-liveness: Informa que el servicio se encuentra en ejecución.
  - /health: Informa que el servicio se encuentra en ejecución y valida conectividad con sus dependencias.
- Módulo External
  - /api/external: Incluye una llamada a un servicio externo utilizando el HttpProvider de NestJs y axios.
- Módulo Indicadores
  - /api/uf: Incluye la ejecución de una query en oracle, utilizando la librería interna de oracle-nest
  - /api/utm: Incluye la ejecución de un SP en oracle, utilizando la librería interna de oracle-nest
- Logs
  - Incluye la librería interna logger-nest con 2 modalidades de logs.
    - Modo development: logs en una línea para modo desarrollo.
    - Modo json: logs en formato json para agrupadores de logs.
- Carga de Variables de entorno utilizando dotenv
- Exception Filter general para manejar errores no controlados por la aplicación.
- Expone documentación OpenAPI en modo desarrollo.
  
* *Para utilizar el modo desarrollo setear NODE_ENV=development*


## Deployment
  
<details>
  <summary>Mostrar</summary>  

El despliegue de esta aplicación está automatizado a través de GitHub Actions.
Cada etapa del deploy se realiza a través de un pipeline diferente:

Build de la aplicación;
Build y push de la imagen al Docker Registry;
Construcción del manifiesto Helm con la información del plan;
Actualización del repositorio de configuración con el nuevo manifiesto creado en la etapa anterior.
El repositorio cuenta con tres ramas: development, staging y production.

El pipeline se activa cuando se realiza un push en alguna de estas ramas. `development`, `staging` y `production`.

IMPORTANTE: El pipeline ignorará cualquier commit/push en ramas que no sean estas tres.
> Puedes encontrar más información en el Readme de [Estructura de Deploy](https://github.com/BanmedicaDocs/playbook/blob/main/content/resources/pipelines/nueva-estructura-de-deploy.md).
</details>

## Secretos
  
<details>
  <summary>Mostrar</summary>  
Se deben utilizar variables para almacenar información privada, como contraseñas y otros datos de identificación y se utilizan para que las aplicaciones y los sistemas accedan a servicios y recursos de que contienen información confidencial. 

> Lista y descripción de secretos a utilizar (Ejemplo)
> - **Claves API**
> - **Claves criptográficas**
> - **Tokens de acceso**
> - **Claves SSH**
> - **Certificados TLS**
> - **Strings de conexión**

> Los secrets de la aplicación deben ser definidos en el archivo .github/helm/values.yml\
> Puedes encontrar más información en el documento [Uso de secretos y variables de entorno](https://isaprebanmedica.sharepoint.com/sites/ArquitecturaTI/SitePages/uso-de-secrets.aspx).

</details>

## Logs
  
<details>
  <summary>Mostrar</summary>  

Los logs son archivos que registran de manera cronológica las acciones que realiza una aplicación o componente, pueden registrar cualquier actividad, como: Acciones de usuarios, Procesos automatizados, Inicios de sesión fallidos, Intentos fallidos, errores de invocaciones de servicios, trazabilidad de flujos del sistema, entre otros. Clasificaciones: “INFO", “DEBUG”, “WARNING”, “ERROR” y "CRITICAL”. En ambiente productivo se debe activar el nivel de log  “ERROR”.
Para más información dirirgirse al documento [Estructura y uso de Log's](https://isaprebanmedica.sharepoint.com/sites/ArquitecturaTI/SitePages/estructura-y-uso-de-logs.aspx).

</details>

## Servicios
  
<details>
  <summary>Mostrar</summary>  

Se debe especificar las direcciones de los servicios internos utilizando el dominio completo svc.cluster.local. Los servicios dentro de un clúster pueden ser accesibles a través de sus nombres de servicio y puertos correspondientes.

> Puedes encontrar más información en el documento [Llamados entre Servicios de Kubernetes dentro del clúster](https://isaprebanmedica.sharepoint.com/sites/ArquitecturaTI/SitePages/BP-llamados-servicios-cluster.aspx).


</details>

## Librerías compartidas
  
<details>
  <summary>Mostrar</summary>  

Banmédica posee un repositorio de librerías compartidas, entre ellas están una para generación de PDF,
logs a nivel de api y utilitarios. El repositorios de librerías se encuentra en [Packages Github](https://github.com/orgs/banmedica-org/packages).

> Lista de librerías compartidas a utilizar (Ejemplo)
> - **banmedica-libs-logger-nest**
> - **banmedica-libs-oracle-nest**
> - **banmedica-libs-pdf**


</details>


## Installation

```bash
# set environment variables in a .env file
$ cp .env-example .env

# set environment variables to download internal libraries
$ set GITHUB_REPOSITORY_OWNER="banmedica-org"
$ set GITHUB_TOKEN="<your-personal-token-here>"

# install dependencies
$ npm install
```

## Running the app

```bash
# development
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Test

```bash
# unit tests
$ npm run test

# test coverage
$ npm run test:cov
```

## Docker

```bash
# build image
$ docker build . -t arquetipo-back

# run image
$ docker run -d --env-file .\.env -p 8080:8080 arquetipo-back

# run with limited resources
$ docker run -d --env-file .\.env -p 8080:8080 --memory="300m" --cpus="1.0" arquetipo-back
```

## Seguridad en GitHub
  
<details>
  <summary>Mostrar</summary> 

Este repositorio utiliza las herramientas de seguridad integradas de GitHub para garantizar la protección del código y los datos confidenciales.

### Herramientas de seguridad:

- **Dependabot:** Escanea dependencias en busca de vulnerabilidades conocidas.
- **Code Scanning:** Analziza código en busca de vulnerabilidades.
- **Secret Scanning:** Detecta secretos expuestos en el código.


</details>

## Otras consideraciones

Se solicita revisar y analizar la documentación realizada por el equipo de arquitectura en donde se encuentran mejores prácticas y documentos de apoyo para el desarrollo de aplicaciones y componentes bajo un estándar común.

> **Link de interés:** [Sitio Sharepoint Arquitectura](https://isaprebanmedica.sharepoint.com/sites/ArquitecturaTI)

## Stay in touch

- Author - Arquitectura Banmédica
- Website - [Sitio Sharepoint Arquitectura](https://isaprebanmedica.sharepoint.com/sites/ArquitecturaTI)

## License

  Nest is [MIT licensed](LICENSE).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

