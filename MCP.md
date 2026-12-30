# Search the library from Claude

This service lets Claude search the philosopher texts from the web, desktop and phone apps, even when your computer is off. It needs the library database and the embedding model, and no chat model.

It has two tools, and both only read:

- **search_library** finds passages by meaning, or by exact words to check a quotation. Each result has the author, the title and the text around the passage.
- **list_library** lists the philosophers and their books.

It runs apart from the main app. The app's own library pages (`/api/rag`, `/api/ask` and `/api/texts`) have no login check, so don't put the app on a public address for this.

## Set it up on Railway

You'll make three services in one Railway project. Only the last one gets a public address.

### 1. Database

1. Add a service from the Docker image `mjweaver01/philosophizer-pgv-hqe:latest` and name it `postgres`.
2. Add a volume mounted at `/var/lib/postgresql/data`.
3. Add these variables, then deploy:

   ```
   PGDATA=/var/lib/postgresql/data/pgdata
   POSTGRES_PASSWORD=<output of: openssl rand -hex 32>
   ```

4. Wait for the log line `PostgreSQL init process complete`. The first start loads every passage and took about 9 minutes in testing. Don't restart it or turn on Serverless before then.

The loaded database takes about 3 GB. A Hobby volume holds 5 GB.

### 2. Embedding model

1. Add a service from the Docker image `ollama/ollama:latest` and name it `ollama`.
2. Add a volume mounted at `/root/.ollama`.
3. Add this variable, then deploy:

   ```
   OLLAMA_HOST=[::]:11434
   ```

It needs no public address. The next service tells it to download the model.

### 3. Library service

1. Add a service from this GitHub repository and name it `library-mcp`.
2. Add these variables, then deploy:

   ```
   RAILWAY_DOCKERFILE_PATH=Dockerfile.mcp
   MCP_API_KEY=<output of: openssl rand -hex 32>
   DATABASE_URL=postgresql://postgres:${{postgres.POSTGRES_PASSWORD}}@${{postgres.RAILWAY_PRIVATE_DOMAIN}}:5432/philosophizer
   EMBEDDING_BASE_URL=http://${{ollama.RAILWAY_PRIVATE_DOMAIN}}:11434/v1
   ```

3. Check its log for these two lines:

   ```
   Embedding model matches the library (1.0000).
   Library ready: 190 books.
   ```

   If the first line says the model doesn't match, searches stay off until it does.
4. Under **Settings > Networking**, generate a public domain.

The service won't start without a key of at least 32 characters. Keep the key out of the repository and out of web addresses.

### 4. Keep the cost down

Do this after `Library ready` shows.

1. On `postgres` and on `ollama`, turn on **Settings > Deploy > Serverless** and deploy the change. They stop after 5 to 10 quiet minutes and start again when a search comes in. Leave it off on `library-mcp`.
2. Under **Settings > Deploy > Replica Limits**, set memory to 512 MB on `postgres` and 1 GB on `ollama`.
3. Set a hard usage limit on the workspace's **Usage** page. Railway takes everything offline when it's reached.

The first search after a quiet spell waits for both services to start. The library service keeps trying for up to a minute.

If a service won't wake, redeploy it. If that keeps happening, turn Serverless off for that service.

## Connect Claude

In Claude, open the connectors page, choose **Add custom connector** and fill in:

- **URL:** `https://<your library-mcp domain>/mcp`
- **Sign-in method:** API key, sent as `Authorization: Bearer`
- **Key:** your `MCP_API_KEY`

For Claude Code:

```bash
claude mcp add --transport http philosophizer-library https://<your library-mcp domain>/mcp \
  --header "Authorization: Bearer <your MCP_API_KEY>"
```

To change the key, set a new `MCP_API_KEY` on Railway and update the connector.

## What it costs

Railway's Hobby plan is $5 a month and includes $5 of usage. Memory is $10 per GB each month, CPU $20 per vCPU and storage $0.15 per GB (December 2026).

Memory measured with the public library:

| Service | Idle | After searches |
|---------|------|----------------|
| `library-mcp` | under 100 MB | under 100 MB |
| `postgres` | about 20 MB | up to its 512 MB limit |
| `ollama` | about 350 MB | about 900 MB |

Some of that is cached files, which Railway appears to count as memory.

- **With Serverless on:** about $1 to $3 of usage a month, so the plan's $5 covers it.
- **With everything always on:** up to about $15 of usage a month.

These are estimates from tests outside Railway. The Usage page shows the real figure.

## How a search works

The app's search reads every stored question vector, about 1 GB, each time. That's fine on a laptop and slow and costly on a small server. This service adds one 73 MB table, `mcp_search_bits`, that holds one bit for each number in the vectors. It picks 450 candidates from that table, then scores only those with the full vectors. In 30 test searches it found 99% of the results that scoring every passage gives.

It builds the table on its first start, and again whenever the passages change. It leaves the app's own tables and search alone.

## Run it on your computer

```bash
MCP_API_KEY=$(openssl rand -hex 32) \
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/philosophizer \
EMBEDDING_BASE_URL=http://localhost:1234/v1 \
EMBEDDING_MODEL=text-embedding-nomic-embed-text-v1.5-embedding \
bun run mcp
```

Tests: `bun test src/mcp`
