# CropBridge DevOps Progress

## Current phase

- **Phase 1 - Inspect and fix the existing application:** implemented and locally verified.
- **Phase 2 - Dockerize the application:** implemented and verified locally with Docker Compose.
- **Phase 3 - Configure SonarQube:** implemented and locally verified.
- **Phase 4 - Configure Jenkins:** CI pipeline verified through tests, SonarQube quality gate, and local Docker image builds.
- **Phase 5 - Docker Hub integration:** next; awaiting Docker Hub namespace/repository and visibility decisions.
- No external repositories, cloud resources, public endpoints, or deployment infrastructure have been created.

## Phase 1 findings

- `client/` is a React 18, Vite, Redux Toolkit, Axios, and Socket.IO client. Its API base is configured with `VITE_API_URL`.
- `api/` is a CommonJS Express/Mongoose API with JWT authentication and Socket.IO. It reads `PORT`, `MONGO_URI`, `JWT_SECRET`, and `JWT_EXPIRE` from the environment.
- `ml-service/` is a FastAPI application. It loads the model and dataset from paths relative to `app.py`. The API forwards price predictions to it.
- The existing Vite `/api` proxy targeted port `3000`, while the API listens on port `5000`.
- The backend npm test command was a placeholder that always failed.
- Authentication already validated the stored token at startup and cleared it after a failed `/auth/me` request, but the client initially treated any stored token as authenticated before that check completed.
- The API and Socket.IO client had fixed local service URLs. The ML integration also returned prediction errors as successful HTTP responses.
- Both environment files were tracked. They are now removed from Git tracking, ignored, and retained locally; placeholder templates are provided. No environment-file values are recorded here.
- `api/node_modules/` initially contained 2,709 tracked files. With approval, they have been removed from Git tracking while retaining the local directory.
- The ML service has no dependency manifest in the repository. Its imports and model were verified with the installed local Python environment; exact pinned image dependencies remain to be established during containerization.

## Changes made

- Corrected the Vite API proxy target and added a WebSocket proxy for `/socket.io`.
- Routed the browser Socket.IO connection through the current origin so Vite and a future same-origin reverse proxy can forward it.
- Configured the API's Socket.IO allowed origins through `CLIENT_ORIGINS`, with existing localhost origins as the development default.
- Made the API's ML service base URL configurable through `ML_SERVICE_URL`, and forward FastAPI `detail` errors as well as `error` responses.
- Changed the ML service to return HTTP 404 when no matching dataset exists and HTTP 422 when there is insufficient history.
- Made the client wait for a stored token to be validated before treating the session as authenticated.
- Replaced the backend placeholder test with isolated tests for registration, login, and valid, missing, and expired JWTs.
- Added root ignore rules and safe `api/.env.example` and `client/.env.example` templates. Local `.env` files remain on disk and are ignored.

## Verification

- Backend: `npm test` passed, 5 tests.
- Frontend: `npm run build` passed.
- Frontend lint: still fails on the existing unused `getStatusBadgeClass` in `client/src/components/OrderItem.jsx`; `client/src/context/SocketContext.jsx` also has a Fast Refresh warning. The unrelated lint error was not changed.
- Local services: the API returned HTTP 200 and connected to the local MongoDB service.
- Vite `/api` proxy reached the protected API and returned the expected HTTP 401 without credentials.
- Socket.IO WebSocket connection through the Vite proxy succeeded.
- The ML model produced the expected prediction fields from a real dataset row, both directly and through the backend API.
- A nonexistent test login returned the expected HTTP 401; no database account was created. Registration and successful login behavior are covered by isolated controller tests with a mocked model.
- The API correctly forwarded a missing-dataset HTTP 404 from the ML service.
- Verification did not create MongoDB records or perform any deployment.

## Decisions and pending items

- Keep Jenkins responsible for CI and GitOps updates; Argo CD will own Kubernetes delivery. No Kubernetes deployment was attempted in Phase 1.
- Jenkins, Minikube, and Argo CD setup is deferred until the corresponding phase is approved.
- Docker Hub repository names and credentials will be requested only when the image-publishing phase is reached. Do not send passwords or tokens in chat.
- The separate `cropbridge-gitops` repository requires approval before creation.
- A public webhook endpoint or secure tunnel requires approval before exposure.
- With approval, tracked `api/node_modules/` files were removed from Git while retaining local copies.
- A browser-driven successful registration/login flow was not run because it would create persistent user data in the local MongoDB database.

## Phase 2 implementation and verification

- Added multi-stage frontend build and non-root Nginx serving with SPA routing, `/api` proxying, and Socket.IO WebSocket forwarding.
- Added non-root API and ML-service images, health checks, and pinned Python requirements based on the verified local model runtime versions.
- Added Compose services for frontend, API, ML, and MongoDB with service DNS, health-based startup ordering, a persistent MongoDB volume, and a private bridge network. Only the frontend is published to loopback.
- Added a root `.env.example`. A local ignored `.env` was generated with random MongoDB and JWT credentials; values are not recorded or displayed.
- `docker-compose --env-file .env.example config --quiet` passed.
- Docker Desktop was initially installed but stopped; it was started. `docker-compose up -d --build` completed successfully for all four services.
- All four containers report healthy. The persistent database volume and project-specific bridge network are present. API, ML, and MongoDB ports are not published to the host.
- Verified the app at `http://localhost:8081`: the frontend serves successfully, its `/api` proxy reaches the API, and a real prediction flows through Nginx → API → ML service. Missing ML data propagates as HTTP 404.
- Verified a Socket.IO WebSocket through Nginx to the API, and an invalid login request reaches MongoDB and returns HTTP 401. No user/account records were created.
- Container processes run as non-root for the API (UID 1000), ML service (UID 10001), and frontend (UID 101).
- An unrelated existing container already owns host port 8080. The Compose project was isolated under `cropbridge-phase2` and bound only to loopback port 8081; no unrelated containers were stopped or modified.
- The Compose stack is left running for local use. MongoDB data persists in the project-scoped `cropbridge-phase2_mongo-data` volume.

## Phase 3 implementation and verification

- Added persistent, internal-only PostgreSQL storage for SonarQube and bound the SonarQube UI only to loopback port 9000. SonarQube state uses named volumes; no Sonar database port is published.
- Added a profile-gated, pinned SonarScanner CLI service. It receives only explicit source/test/report mounts; `.env` is not mounted into the scanner.
- Added `sonar-project.properties` for JavaScript/React, Node.js, and Python analysis; coverage paths; generated/model/data exclusions; Python 3.12; and waiting for the server quality-gate result.
- Added `c8` API LCOV reporting, isolated Python test requirements, and relative-path Python coverage configuration so reports resolve in the Linux scanner.
- API tests passed: 5 tests; LCOV reports 72.65% statement/line coverage. ML service and model-training tests passed: 13 tests; Python coverage reports 100% for `app.py` and 80% for the training script (91% combined, including tests).
- `docker compose config -q` passed. Docker Engine client/server 28.4.0 is responsive; all four application containers, PostgreSQL, and SonarQube are healthy.
- SonarQube `/api/system/status` reports `UP` and its UI is bound to `127.0.0.1:9000`. PostgreSQL has persistent storage and is not published to the host. The server's default `Sonar way` quality gate is enabled.
- SonarQube's default admin password was changed and an analysis token created. Both values are stored only in ignored root `.env`; neither is printed or mounted into the scanner.
- The final SonarScanner analysis completed successfully. Python and JavaScript coverage reports were imported without path errors. The recorded gate is `OK`: new-code coverage 80% (threshold 80%), new duplicated lines 0% (threshold 3%), and new violations 0.
- Sonar reports overall project coverage of 13.3%, 1 bug, 2 vulnerabilities, and 12 code smells. The built-in gate passed on new-code conditions; these existing overall findings are not hidden by that result and remain for follow-up.
- During Docker recovery, the user freed disk space; the user-authorized build-cache/dangling-image prune reclaimed about 1.1 GB of build cache. No containers or volumes were removed. The CropBridge Compose stack remains running at `http://localhost:8081`.
- The first scan's Python coverage report used a Windows absolute path and did not import. This was corrected with relative coverage paths; a subsequent scan surfaced the untested training script and failed the 80% gate. Genuine tests were added for its data preparation, split, training, evaluation, and model-save behavior; the final scan then passed.
- The API dependency installation reported 21 npm audit findings (7 moderate, 11 high, 3 critical). They are recorded as a follow-up and were not changed as part of this phase.

## Phase 4 implementation and verification

- Added an opt-in Jenkins service to Compose using a JDK 21 controller image with pinned Pipeline, GitHub, Docker, credentials, SonarQube, and workspace-cleanup plugins. The Jenkins UI is published only on loopback at `http://127.0.0.1:8082`; Jenkins data uses a named volume.
- Jenkins uses the local Docker socket through supplementary group access, not privileged mode. From Jenkins, Docker CLI 29.10.2 successfully reached Docker Engine 28.4.0.
- Added a bootstrap administrator using the ignored local `.env`. An initial generated password exceeded bcrypt's 72-byte limit; it was rotated locally to a 43-byte random value, and the bootstrap script now rejects passwords over 72 UTF-8 bytes. No credential value is recorded here.
- Jenkins is healthy and authenticated as the configured local administrator. The bootstrap completed without errors after the password correction.
- The Jenkinsfile linter identified and helped correct an invalid slash-delimited validation regex and an unsupported `timestamps()` option (the Timestamper plugin is not installed). The Jenkins Pipeline Model Converter now reports `Jenkinsfile successfully validated`.
- Jenkins runs Python 3.13.5. All pinned ML and test dependencies installed in a Jenkins-side virtual environment, and all 16 ML and GitOps updater tests passed there (91% combined measured coverage; one upstream Starlette deprecation warning).
- Created the `CropBridge-CI` Pipeline job to check out `main`, and stored the existing local Sonar token in Jenkins Credentials as `sonarqube-analysis-token`. The token value remains only in ignored local `.env` and Jenkins' credential store.
- Jenkins build #1 exposed a missing `GIT_COMMIT` environment value; the Jenkinsfile now uses the checkout result directly. That fix was pushed as `676346d`.
- Jenkins build #2 passed checkout, dependency installation, lint/build, and all tests, then correctly failed the Sonar gate at 60% new-code coverage (80% required) with two new Dockerfile findings. The failure led to focused tests and safer Docker copy rules; the quality gate was not weakened.
- Added API tests for configured Socket.IO origins, database-aware health, and the price-prediction proxy. Added client Vitest tests for same-origin Socket.IO and the price prediction thunk; both API and client LCOV reports are imported by Sonar.
- Jenkins build #3 on commit `bf051fb` completed successfully: 11 API tests, 2 client tests, 16 ML/GitOps tests, client lint/build, and Docker image builds all passed. Sonar gate passed with 95.9% new-code coverage (80% required), 0% new duplication, and 0 new violations.
- Jenkins built local SHA-tagged images `cropbridge-api:bf051fbdada2`, `cropbridge-frontend:bf051fbdada2`, and `cropbridge-ml-service:bf051fbdada2`. `PUBLISH_IMAGES` and `UPDATE_GITOPS` were explicitly false; nothing was pushed to Docker Hub or GitOps.
- Phase 4 CI is verified. It was manually triggered; no GitHub webhook or public endpoint is configured yet. Those belong to Phase 8.
- Client production dependencies also report 9 npm audit findings (2 moderate, 6 high, 1 critical); these are recorded for follow-up and were not changed in this phase.
- Docker Hub publishing and GitOps updates remain disabled by default and were not exercised. Docker Hub names/credentials, GitOps repository creation, webhook exposure, and Kubernetes delivery remain future approved steps. Jenkins is intentionally loopback-only; no public endpoint or webhook tunnel has been configured.
