# Opervia

Local field service management for work orders, dispatch, customers, technicians and quotations.

## Run

```bash
npm install
npm run dev
```

Open the URL shown by Vite. For a production build, run `npm run build`; deploy the generated `dist/` folder to any static hosting service.

## Usage and data

The app starts with fictional Italian service records: 24 work orders, 12 customers, 8 technicians, 10 quotations and 15 equipment records. Changes are saved in this browser's `localStorage`. Settings includes a reset action. Data is local to the browser and will be lost if site storage is cleared; it does not sync across devices. There is no server, account system or external integration.
