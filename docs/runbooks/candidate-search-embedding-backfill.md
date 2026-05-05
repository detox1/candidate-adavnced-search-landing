# Runbook: Candidate Search Embedding Backfill

**Audience**: Operators / DevOps / System Administrators  
**App**: `crm-backend/EmbeddingBackfill`  
**Last verified**: 2026-05-05

---

## Overview

This runbook covers running the `EmbeddingBackfill` tool, which populates `dbo.CandidateDocuments.ContentVector` for CV rows that are missing a vector embedding. Semantic and Hybrid search modes in the Candidate Worklist rely on these embeddings. Run this tool:

- After a bulk CV upload or data migration.
- After restoring a database backup (embeddings may be missing if the backup pre-dates the vector column).
- On a schedule to catch any new uploads that were not embedded at upload time.

---

## Prerequisites

- [ ] **Ollama** is running locally at `http://127.0.0.1:11434` (or the URL configured in `appsettings.json`).
- [ ] The `nomic-embed-text` model is pulled in Ollama: `ollama pull nomic-embed-text`.
- [ ] SQL Server 2025 is accessible with the connection string in `appsettings.json`.
- [ ] The `dbo.CandidateDocuments` table has a `ContentVector VECTOR(768)` column (added by EF migration).
- [ ] .NET 10 SDK is installed on the machine running the tool.

### Verify Ollama is ready

```powershell
curl http://127.0.0.1:11434/api/tags
```

Expected output: JSON listing available models, including `nomic-embed-text`.

---

## Steps

### 1. Navigate to the EmbeddingBackfill project

```powershell
cd crm-backend\EmbeddingBackfill
```

### 2. Review configuration

Open `appsettings.json` and confirm:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "<your SQL Server connection string>"
  },
  "Ollama": {
    "BaseUrl": "http://127.0.0.1:11434/api/",
    "EmbeddingModel": "nomic-embed-text"
  }
}
```

For local overrides (e.g. a different connection string), create `appsettings.local.json` — it is git-ignored.

### 3. Run a dry run first

```powershell
dotnet run -- --dry-run
```

**Expected output:**

```
=== CandidateDocuments Embedding Backfill ===
Ollama  : http://127.0.0.1:11434/api/  model=nomic-embed-text
DB      : Server=…;Database=CRM_DB;…
Batch   : 50
Config  : EmbeddingDimensions=768
*** DRY RUN — no rows will be updated ***

[OK] Ollama is reachable.
[OK] Probe embedding dimensions: 768
[OK] Database ContentVector dimensions: 768
Found N rows missing ContentVector.
```

Check that:

- Ollama is reachable (no `[ERROR]` lines).
- Probe embedding dimensions (`768`) match the database column dimensions (`768`). A mismatch means the wrong model is configured — see Troubleshooting below.
- The count of rows to embed is what you expect.

### 4. Run the backfill

```powershell
dotnet run
```

The tool processes rows in batches of 50 (default). For each batch, it:

1. Reads CV rows where `ContentVector IS NULL`.
2. Extracts plain text from the binary `Content` column (PDF via iText, DOCX via OpenXml, TXT direct).
3. Calls Ollama `POST /api/embeddings` with `search_document: {text}`.
4. Writes the resulting `VECTOR(768)` back to `dbo.CandidateDocuments`.

**Expected output per batch:**

```
Processing batch: 50 rows
  [1/50] CandidateDocumentId=1234 … OK (768 dims)
  [2/50] CandidateDocumentId=1235 … OK (768 dims)
  …
Batch complete. 50 rows updated.
```

When all rows are processed:

```
All done. N rows embedded.
```

If no rows need embedding:

```
Nothing to do — all CV rows already have embeddings.
```

### 5. Override batch size (optional)

For large datasets, increase the batch size for faster throughput (requires more memory):

```powershell
dotnet run -- --batch 100
```

For slow machines or constrained Ollama instances, reduce it:

```powershell
dotnet run -- --batch 10
```

---

## Rollback

The backfill tool only writes to `ContentVector`. To undo:

```sql
UPDATE dbo.CandidateDocuments
SET ContentVector = NULL
WHERE CreatedDateTime >= '<timestamp of your backfill run>';
```

Alternatively, restore the column from a database backup. Full-Text search is unaffected by this column.

---

## Troubleshooting

### `[ERROR] Cannot reach Ollama`

```
[ERROR] Cannot reach Ollama at http://127.0.0.1:11434/api/: …
```

**Fix**: Start Ollama. On Windows, open the Ollama application or run `ollama serve` in a terminal.

### `[ERROR] Dimension mismatch`

```
[ERROR] Dimension mismatch: DB column is VECTOR(768) but model 'nomic-embed-text' returned 384.
```

**Fix**: The configured model produces a different dimension than the database column. Either:
- Pull the correct model: `ollama pull nomic-embed-text` (should be 768 dims).
- Update `Ollama:EmbeddingModel` in `appsettings.json` to a 768-dim compatible model.

### `[ERROR] SQL connection failed`

**Fix**: Verify the connection string in `appsettings.json` or `appsettings.local.json`. Ensure the SQL Server instance is running and the database `CRM_DB` exists.

### A CV row keeps failing (no embedding written)

The tool has a safeguard: rows that cannot produce a `ContentVector` after repeated attempts are skipped to prevent infinite loops. Check the console output for `[SKIP]` or `[ERROR]` lines for that row. Common causes:

- The `Content` column is empty or corrupted.
- The CV file is a scanned image-only PDF with no extractable text (requires OCR, which is not part of this tool).
- The extracted text is too short for a meaningful embedding.

### Semantic search still returns no results after backfill

Verify that the FTS catalog is enabled and check `ContentVector IS NOT NULL` count:

```sql
SELECT COUNT(*) FROM dbo.CandidateDocuments
WHERE CandidateDocumentTypeId = 1
  AND DeletedDateTime IS NULL
  AND ContentVector IS NOT NULL;
```

If the count is 0 after running the tool, re-check for `[ERROR]` lines in the backfill output.

---

## Monitoring / Scheduled Runs

To keep embeddings current after daily CV uploads, schedule the backfill as a Windows Scheduled Task or a CI/CD pipeline step:

```powershell
# Example: scheduled task command
dotnet run --project "C:\Apps\crm-backend\EmbeddingBackfill" -- --batch 50
```

The tool is idempotent — rows already having a `ContentVector` are skipped.
