# Candidate Advanced Search — Introduction

**Audience**: Recruiters, Recruiting Managers  
**App**: `crm-backend` (CRM MVC)

---

## What Is Candidate Advanced Search?

Candidate Advanced Search is the power-search layer built into the CRM worklist. It goes far beyond typing a name or filtering by city — it lets you describe the candidate you are looking for in natural language, with boolean precision, or using semantic meaning, and the system finds the best matches from every uploaded CV in the database.

Three search modes are available:

| Mode | What you type | What the system does |
|------|--------------|----------------------|
| **Full-Text** | Keywords, boolean expressions | Scans CV text for exact words, inflections, and synonyms |
| **Semantic** | A natural-language description | Understands the *meaning* of your query and finds conceptually similar CVs |
| **Hybrid** | Keywords + natural-language description | Combines both signals for the broadest, most accurate results |

---

## What Is Full-Text Search?

Full-text search (FTS) is a technique that searches the actual *content* of documents — not just database fields like name or city. The CRM indexes the raw text of every uploaded CV (`CandidateDocuments.Content`) using **SQL Server Full-Text Search**.

Two sub-modes exist under the hood:

- **Free-text** (default): You type a plain phrase like `"Java developer with leadership experience"`. SQL Server automatically applies stemming (matching *lead*, *leader*, *leading*), inflection, and synonym expansion. Best for natural-language phrases.
- **Boolean / operator** mode: You write structured expressions using `AND`, `OR`, `NOT`, `NEAR`, `FORMSOF`, `ISABOUT`, or quoted phrases. The system switches to `CONTAINSTABLE` automatically when it detects these operators. Best for precise, multi-term searches.

**What full-text search is good at**: Finding candidates who literally used certain words or phrases in their CV.  
**Its limitation**: It does not understand meaning. Searching for `"engineer"` won't find a CV that only says `"software developer"`.

---

## What Is Semantic Search?

Semantic search understands the *meaning* of your query rather than looking for specific words. It uses **vector embeddings** — a mathematical representation of meaning — to compare your query to the meaning of every indexed CV.

How it works in the CRM:

1. Every uploaded CV is converted to a 768-dimensional vector by an AI model ([`nomic-embed-text`](https://ollama.com/library/nomic-embed-text) via Ollama) and stored in the database as `CandidateDocuments.ContentVector`.
2. When you run a semantic search, the CRM converts your query text into the same kind of vector on the fly.
3. SQL Server computes the **cosine distance** between your query vector and every CV vector. A distance of `0` means perfectly identical meaning; `2` means completely opposite.
4. Only CVs with a cosine distance ≤ `0.40` are returned — this threshold filters out weak matches.

**What semantic search is good at**: Finding candidates whose CV *means* the same thing as your description, even if they use completely different words. For example, `"fullstack C# developer"` will surface candidates whose CVs say `.NET engineer`, `ASP.NET`, `web developer`, etc.  
**Its limitation**: It requires all CVs to have been processed by the embedding model. CVs uploaded before the embedding backfill ran, or with very short text, may not appear.

---

## What Is Hybrid Search?

Hybrid search runs both full-text and semantic search simultaneously and combines their scores into a single **HybridScore**:

$$\text{HybridScore} = \left(\frac{\text{FtsRank}}{1000} \times 0.4\right) + \left(\left(1 - \frac{\text{VectorDistance}}{2}\right) \times 0.6\right)$$

- Full-text contributes **40%** of the score.
- Semantic similarity contributes **60%** of the score.
- A candidate only needs to match *either* source to appear in results — a FULL OUTER JOIN ensures nothing is missed.
- The vector branch still applies the distance gate (≤ `0.40`) to exclude noise.

Results are ordered by HybridScore descending — the best all-round matches appear first.

**When to use hybrid**: When you have a clear keyword (a job title or technology) *and* a broader conceptual description. Hybrid gives you precision and recall at the same time.

---

## How It Fits Into the Recruiting Workflow

```
Recruiter opens a job opening
        │
        ▼
Opens Candidate Worklist → clicks Advanced Search
        │
        ├─ Types keywords / boolean query  ──────────▶ Full-Text mode
        │
        ├─ Types natural-language description ────────▶ Semantic mode
        │
        └─ Types both ────────────────────────────────▶ Hybrid mode
                │
                ▼
        CRM queries CV documents against the input
                │
                ▼
        Ranked candidate list (by FtsRank / VectorDistance / HybridScore)
                │
                ▼
        Recruiter reviews profiles → adds to hotlist or process
```

---

## Related Documents

| Document | Purpose |
|----------|---------|
| [Feature Doc](../features/candidate-advanced-search.md) | Technical detail: how each mode works, config keys |
| [How-to Guide](../how-to/how-to-use-candidate-advanced-search.md) | Step-by-step usage for recruiters |
| [Workflow](../workflows/candidate-search-workflow.md) | End-to-end recruiting flow with search decision points |
| [Runbook](../runbooks/candidate-search-embedding-backfill.md) | Operator guide: embedding backfill, troubleshooting |
| [FAQ](../faq/candidate-search-faq.md) | Common questions and answers |
| [Onboarding](../onboarding/candidate-search-for-new-recruiters.md) | First-time guide for new recruiters |
