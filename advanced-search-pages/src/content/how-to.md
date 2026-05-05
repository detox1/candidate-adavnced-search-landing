# How to Use Candidate Advanced Search

**Audience**: Recruiters  
**Time**: ~5 minutes

---

## Before You Start

- You need an active CRM account with at least **Recruiter** role.
- For **Semantic** and **Hybrid** search to return results, CVs must have been processed by the embedding model. If you just uploaded a batch of CVs, ask your system administrator to run the [embedding backfill](../runbooks/candidate-search-embedding-backfill.md).
- Full-Text search works for all CVs regardless of embedding status.

---

## Steps

### Open Advanced Search

1. Log in to the CRM.
2. Navigate to **Candidates** in the top menu.
3. Click **Worklist**.
4. Click the **Advanced Search** button (or the search icon, depending on your UI version). The advanced search panel opens — either inline or as a modal.

---

### Run a Full-Text Search

Use this mode when you know specific keywords, technologies, or job titles that must appear in the CV.

1. In the **Advanced Query** field, type your search term.
   - For plain language: `senior Java developer with leadership experience`
   - For boolean precision: `Java AND Spring AND NOT junior`
2. Set the **Mode** selector to **Full-Text**.
3. Click **Search**.

**Results are sorted by `FtsRank` (highest first).**  
A higher rank means the CV contained more or better matches to your keywords.

#### Full-Text operator reference

| Operator | What it does | Example |
|----------|-------------|---------|
| `AND` | Both terms must appear | `Java AND Python` |
| `OR` | Either term can appear | `Java OR Python` |
| `NOT` | Exclude a term | `developer AND NOT junior` |
| `NEAR` | Terms must be close together | `NEAR((AWS, cloud), 5)` |
| `"…"` | Exact phrase | `"machine learning"` |
| `FORMSOF(INFLECTIONAL, …)` | All grammatical forms | `FORMSOF(INFLECTIONAL, manage)` |
| `ISABOUT(…)` | Weighted importance | `ISABOUT(Java weight(.8), Python weight(.5))` |
| *(plain text)* | Natural-language, stemming | `senior backend developer` |

> **Tip**: If you use any operator above, the system uses strict boolean matching (CONTAINSTABLE). If you type plain text without operators, it uses natural-language matching (FREETEXTTABLE) which automatically handles plurals, tenses, and synonyms.

---

### Run a Semantic Search

Use this mode when you want to describe the type of candidate in plain English, regardless of what exact words appear in their CV.

1. In the **Advanced Query** field, type a natural-language description of the candidate you are looking for. Be specific and descriptive:
   - `I need a fullstack C# and React developer with cloud architecture experience`
   - `Senior HR business partner with tech industry and talent acquisition background`
2. Set the **Mode** selector to **Semantic**.
3. Click **Search**.

**Results are sorted by `VectorDistance` (lowest first).**  
A lower distance means the CV is conceptually closer to your description. Scores above `0.40` are automatically excluded as too dissimilar.

> **Why might I see fewer results in Semantic mode?**  
> Only CVs that have been processed by the AI embedding model are searchable in semantic mode. If a CV was uploaded recently, it may not yet have an embedding. Ask your administrator to run the backfill. See [FAQ](../faq/candidate-search-faq.md) for more.

---

### Run a Hybrid Search

Use this mode when you want the best of both worlds — keyword precision combined with semantic understanding.

1. In the **Advanced Query** field, type your search (can be keywords, boolean, or natural language).
2. Set the **Mode** selector to **Hybrid**.
3. Click **Search**.

**Results are sorted by `HybridScore` (highest first).**  
The hybrid score combines FTS keyword rank (40%) and semantic similarity (60%) into a single relevance score between 0 and 1.

> **Tip**: Hybrid mode gives the most complete results. A candidate who uses different words but has the same meaning as your query will still appear, ranked by how well they match semantically.

---

### Sort and Filter Results

- Click any column header to sort by that column.
- Click the **score column** (FtsRank / VectorDistance / HybridScore) to sort by relevance score.
- Combine Advanced Search with the standard column filters (city, category, GDPR status, etc.) — they work together.

---

### Act on Results

1. Click a candidate row to open their profile.
2. To open the CV document, click the **CV** icon in the profile.
3. To shortlist the candidate:
   - Click **Add to Hotlist** to add them to your personal hotlist.
   - Click **Assign to Process** (or **Add to Prospect**) to link them to a job opening.

---

## Verify

After running a search:

- You should see a ranked list of candidates with score values in the last column.
- The results counter shows the total number of matching candidates.
- If you see the message *"Invalid search query"*, your Full-Text syntax has an error — see [FAQ](../faq/candidate-search-faq.md).

---

## Next Steps

- [Workflow: End-to-end candidate search process](../workflows/candidate-search-workflow.md)
- [FAQ: Common questions about advanced search](../faq/candidate-search-faq.md)
- [Introduction: What is full-text and semantic search?](../candidate-advanced-search/INTRODUCTION.md)
