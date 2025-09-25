lottery-machine-simulator/
├─ src/
│  ├─ controllers/       # Handles request logic
│  │   └─ drawController.ts
│  ├─ models/            # Data structures / DB models
│  │   └─ drawModel.ts
│  ├─ routes/            # Express route definitions
│  │   └─ drawRoutes.ts
│  ├─ services/          # Business logic / simulator logic
│  │   └─ drawService.ts
│  ├─ utils/             # Helpers (HMAC sign, JSON canonicalize)
│  │   └─ crypto.ts
│  ├─ config/            # Config files / env
│  │   └─ index.ts
│  └─ app.ts             # Express app entry point
├─ .env                  # Environment variables
├─ tsconfig.json          # TypeScript config
├─ package.json
