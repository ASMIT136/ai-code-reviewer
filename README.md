# Code Reviewer

Full-stack code review app with a React frontend and an Express/MongoDB backend.

## Project Structure

- `frontend/` - React app
- `BackEnd/` - Express API

## Local Setup

```bash
npm install
npm --prefix BackEnd install
npm --prefix frontend install
```

Create environment files from the examples:

- `BackEnd/.env.example` -> `BackEnd/.env`
- `frontend/.env.example` -> `frontend/.env`

Run locally:

```bash
npm run backend
npm run frontend
```

## Deployment Notes

Backend services need these environment variables:

- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`
- `GROQ_API_KEY` or the API key expected by the configured AI provider
- `PORT`
- `HOST`

Frontend builds need:

- `REACT_APP_API_URL`

Set `REACT_APP_API_URL` to the deployed backend URL and `CLIENT_URL` to the deployed frontend URL.
