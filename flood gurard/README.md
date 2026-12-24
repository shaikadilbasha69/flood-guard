# Varada Drishti — Complete Full-Stack Hackathon Prototype

The supplied frontend is preserved and connected to a zero-dependency Node.js backend. Data is persisted in `database.json`.

## Run
Requires Node.js 18+.

```bash
npm start
```

Open **http://localhost:3000**.

## Backend APIs
`GET /api/health` · `GET /api/bootstrap` · `GET /api/villages` · `GET /api/villages/:id` · `GET /api/alerts` · `GET /api/alerts/:id` · `PATCH /api/alerts/:id` · `GET /api/weather` · `GET /api/river` · `GET /api/forecast` · `GET /api/analytics` · `GET/PUT /api/settings` · `POST /api/risk/calculate` · `POST /api/sensors/ingest`

## Dataset
`database.json` starts from the project's existing mock data. Your real hackathon CSV/XLSX dataset should be imported into the same structures before using the risk engine for real predictions.

## Risk engine
The included endpoint is a transparent weighted prototype using rainfall, river level, elevation, drainage and historical-risk factors. It is suitable for demonstrating the architecture, not for real emergency decisions.

## License
MIT — see `LICENSE`.

## Production next steps
Use PostgreSQL/MySQL, real authentication, HTTPS, sensor authentication, background jobs, audit logs, rate limiting, validated hydrology/ML models, and real weather/river feeds.
