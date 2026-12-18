# Full Stack Development Environment – Practical Notes

**Student:** Nirajan Sah  
**Module:** Software Development 2 (SD2)  
**Laboratory:** Lab 3

## 1. Introduction

This document describes the steps involved in preparing a full stack development environment using Docker Desktop, Node.js and npm.

## 2. Installing the Development Tools

The following tools are required:

- Docker Desktop with WSL 2 support.
- Node.js LTS.
- npm, which is included with Node.js.

After installation, the software versions can be checked using PowerShell:

```bash
docker --version
node --version
npm --version
```

## 3. Testing Docker

Docker can be checked by running the following command:

```bash
docker run hello-world
```

This command downloads and runs the Docker hello-world image when it is not already available locally.

## 4. Setting Up the Application

The laboratory uses a supplied Node.js application scaffold.

Clone the repository:

```bash
git clone https://github.com/lisahas/node-web-app-scaffolding
```

Move into the project directory:

```bash
cd node-web-app-scaffolding
```

Install the application dependencies:

```bash
npm install
```

## 5. Environment Configuration

1. Locate the supplied `env-sample` file.
2. Create a local `.env` file using the sample.
3. Add the appropriate local configuration values.
4. Keep the `.env` file private and do not upload it to GitHub.

The variable names must match those used by the supplied application.

## 6. Starting the Application Services

Start the services using the Docker Compose command specified in the laboratory instructions:

```bash
docker compose up
```

When the services start successfully, the application and phpMyAdmin can be accessed through their local addresses:

- Application: `http://127.0.0.1:3000`
- phpMyAdmin: `http://127.0.0.1:8081`

## 7. Application and Database Testing

The following activities are used to examine the application:

1. Open the application in a web browser.
2. Check that the application responds correctly.
3. Open phpMyAdmin.
4. Inspect the available database.
5. Review the supplied database connection file.
6. Test the `/db_test` route as described in the laboratory instructions.

## 8. Key Learning Outcomes

This laboratory develops an understanding of:

- Development environment configuration.
- Docker images and containers.
- Node.js and npm.
- Docker Compose services.
- Environment variables.
- Web application and database connectivity.

## 9. Conclusion

The laboratory demonstrates how to prepare a full stack development environment and run an application with supporting services. It provides practical experience with containerisation, application dependencies and database connectivity.
