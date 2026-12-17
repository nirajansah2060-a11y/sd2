# Lab 03 – Setup Guide and Practical Record

**Student:** Nirajan Sah

This guide follows the Full Stack Development Environment lab instructions. Use the official scaffold and the exact commands in your classroom lab sheet. The commands below are a reference; Docker Compose syntax can vary by installed version.

## 1. Install the required tools
On your personal Windows laptop:
1. Install Docker Desktop for Windows and use the WSL 2 backend, as directed by the lab sheet.
2. Install the current Node.js LTS release, as directed by the lab sheet.
3. Restart Windows if the installers request it.
4. Open PowerShell or the VS Code terminal.

## 2. Check the installations
Run these commands separately:

```powershell
docker --version
docker compose version
node --version
npm --version
```

If a command is not recognised, stop and resolve that installation before continuing.

## 3. Test Docker
Run:

```powershell
docker run hello-world
```

Confirm that Docker reports its hello-world test message. Capture a screenshot of the actual terminal output.

## 4. Get the official university scaffold
In the terminal, move to the parent folder where you want the project, then run:

```powershell
git clone https://github.com/lisahas/node-web-app-scaffolding
```

Open the cloned `node-web-app-scaffolding` folder in Visual Studio Code.

## 5. Configure the application
Follow the classroom lab sheet:
1. Locate the scaffold's `env-sample` file.
2. Create the local `.env` file as instructed, using the sample as the starting point.
3. Keep `.env` local. Do not upload it to this public GitHub repository.
4. Open the terminal in the scaffold project directory.
5. Run:

```powershell
npm install
```

## 6. Start and test the application
Use the Docker Compose command specified by your lab sheet. Depending on the installed Compose version, the command may be:

```powershell
docker compose up
```

The lab sheet may use `docker-compose up`; use the version that works with your setup.

When the services are running, test the lab URLs:
- Node application: http://127.0.0.1:3000
- phpMyAdmin: http://127.0.0.1:8081
- Database test route: http://127.0.0.1:3000/db_test

Only record a successful result after you have opened and checked it on your own computer.

## 7. Inspect the application and database
As directed by the lab:
- Inspect `services/db.js`.
- Inspect `app.js`.
- Load the SQL file supplied with the lab into the database.
- Test the database connection using the provided route.

Do not invent database records or claim a connection worked unless you have verified it.

## 8. Suggested evidence screenshots
Save genuine screenshots in `Evidence/`:
- `01-tool-versions.png` – Docker, Node.js and npm version output.
- `02-docker-hello-world.png` – successful Docker hello-world output.
- `03-scaffold-in-vscode.png` – official scaffold opened in VS Code.
- `04-docker-compose-running.png` – services running in the terminal.
- `05-node-app-browser.png` – Node application opened in the browser.
- `06-phpmyadmin-browser.png` – phpMyAdmin opened in the browser.
- `07-database-test.png` – database test route result.
- `08-database-configuration.png` – relevant code/configuration view with all credentials hidden.

The assessment requires at least two screenshots from each lab sheet. Use the lab sheet's exact evidence requirements if they request particular screenshots.

## 9. Completion record
Do not tick an item until you have completed and checked it.

- [ ] Docker Desktop installed and running.
- [ ] Node.js LTS installed.
- [ ] Docker hello-world test completed.
- [ ] Official scaffold cloned.
- [ ] Local `.env` created and kept private.
- [ ] Dependencies installed.
- [ ] Docker Compose services started.
- [ ] Node application tested.
- [ ] phpMyAdmin tested.
- [ ] Database test route checked.
- [ ] Genuine screenshots saved.
