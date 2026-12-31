# Ideagent: Natural-language queries over your CSV data

Ideagent is a text-to-SQL agent. You upload a CSV file, it builds a SQLite database from it, and then you ask questions in plain language. An LLM writes the SQL, the backend runs it and returns the results.

## How it works

1. **Upload a CSV** (`POST /upload-csv`). The backend stores the file and infers the type of each column (int, float, text).
2. **Build the database** (`POST /create-database`). A `CREATE TABLE` statement is generated from the inferred schema and the rows are loaded into SQLite.
3. **Ask a question** (`POST /prompt-query`). The table schema and your question are sent to the model (`gpt-4o-mini`) with a system prompt that forces it to answer with SQL only. The query is executed and the results are returned as columns and rows.

Other endpoints: `GET /data` (paginated preview of the uploaded CSV, 5 rows per page, optional filter by name) and `POST /query-database` (run a SQL query directly).

## Stack

- **Backend:** Python, FastAPI, SQLite, OpenAI API
- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS, Radix UI, React Hook Form + Zod

```
backend/
  main.py           FastAPI app
  routers/          csv_router, db_router, ai_router
  services/         csv_service, db_service, ai_service
frontend/           Next.js app (chat, get-started, pricing and sign-in pages)
systemPrompt.txt    system prompt for the SQL agent
```

## Running it locally

**Backend**

```bash
cd backend
pip install -r requirements.txt openai
export OPENAI_API_KEY="your-key"
cp ../systemPrompt.txt .          # ai_service reads it from the working directory
uvicorn main:app --reload         # http://localhost:8000/docs
```

**Frontend**

```bash
cd frontend
npm install
npm run dev                       # http://localhost:3000
```

## Limitations and next steps

This is a prototype. Before using it with real data:

- **Validate generated SQL.** The model's query is executed as is. A production version should only allow read-only `SELECT` statements, run them on a read-only connection and set a row limit, so a bad or malicious prompt can't modify or delete data.
- **Sanitize table and column names** taken from the CSV before building the `CREATE TABLE` statement.
- Support several tables and joins, and keep the conversation context between questions.
- Add tests and an evaluation set of question → expected-SQL pairs to measure accuracy.
