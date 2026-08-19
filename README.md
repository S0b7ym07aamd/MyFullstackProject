# MyProject - Fullstack E-Commerce Application

Clean, modular Fullstack Web Application structured with:
- **`Backend/`**: Node.js Express & MongoDB REST API Server
- **`Frontend/`**: Angular 17+ Application with Standalone Component Architecture

## Project Structure
```text
MyProject/
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middelwares/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── package.json
│   └── server.js
└── Frontend/
    ├── src/
    │   ├── app/
    │   │   ├── admin/
    │   │   ├── components/
    │   │   ├── services/
    │   │   └── app.routes.ts
    │   └── environments/
    ├── angular.json
    └── package.json
```

## How to Run

### 1. Run Backend Server:
```bash
cd Backend
npm start
```
Runs on `http://localhost:5000`

### 2. Run Frontend Application:
```bash
cd Frontend
npm start
```
Runs on `http://localhost:4200`
