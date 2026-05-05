# FAQ: Candidate Advanced Search

**Audience**: Recruiters, Recruiting Managers  
**App**: `crm-backend` (CRM MVC)

---

## General

### What is the difference between Full-Text, Semantic, and Hybrid search?

| Mode | Finds candidates by | Best for |
|------|---------------------|---------|
| **Full-Text** | Exact words, boolean logic, stemmed forms | Known keywords, job titles, technology names |
| **Semantic** | Conceptual meaning, regardless of exact wording | Describing a profile in plain English |
| **Hybrid** | Both keywords and meaning, combined | When you want precision and broad recall together |

---

### Which mode should I use?

- Use **Full-Text** if you know the exact word that *must* be in the CV (e.g. `Java`, `SAP`, `Scrum Master`).
- Use **Semantic** if you want to describe the person: "I need someone who has managed cross-functional teams in a SaaS company."
- Use **Hybrid** when in doubt — it produces the most complete results.

---

### Can I combine Advanced Search with the standard filters (city, category, etc.)?

Yes. Standard column filters (city, category, GDPR status, owner, etc.) and Advanced Search work together. The CRM applies both simultaneously — results must satisfy both the filter criteria and the search query.

---

## Full-Text Search

### I typed a query and got an "invalid search query" error. What went wrong?

Your query contains Full-Text boolean syntax that is malformed. Common causes:

| Problem | Example | Fix |
|---------|---------|-----|
| Unclosed quote | `"Java developer` | Close the quote: `"Java developer"` |
| Operator without operand | `AND Spring` | Add the first term: `Java AND Spring` |
| Term is a stopword (e.g. `the`, `a`, `is`) | `a developer` | Remove the stopword or add more terms |
| Invalid NEAR syntax | `NEAR(Java Spring)` | Use: `NEAR((Java, Spring), 5)` |

For plain-language queries without operators, no syntax errors are possible — the system uses free-text mode automatically.

---

### My query returned no results even though I know CVs with those words exist.

Possible causes:

1. **The word is a stopword**: Common words like *the*, *a*, *is*, *in* are excluded from the FTS index. Remove them or search for more specific terms.
2. **The full-text catalog is not covering that document**: Check with your administrator that the `CandidateDocuments` FTS catalog is active and the document was indexed after upload.
3. **The word only exists in a scanned image PDF**: FTS searches text content, not images. The CV text must have been extractable.

---

### What is the difference between plain text and boolean queries in Full-Text mode?

If your query contains `AND`, `OR`, `NOT`, `NEAR`, `FORMSOF`, `ISABOUT`, double quotes, parentheses, or wildcards (`*`), the system uses **structured boolean matching** (CONTAINSTABLE), which requires all conditions to be satisfied exactly.

If you type plain text without any of those symbols, the system uses **natural-language free-text matching** (FREETEXTTABLE), which handles plurals, tenses, and synonyms automatically.

Example:
- `senior developer` → free-text mode → also finds "seniors developing", "development senior"
- `"senior developer"` → boolean mode → exact phrase only

---

## Semantic Search

### Why does Semantic search return fewer candidates than Full-Text for the same query?

Semantic search only returns candidates whose CVs have been processed by the AI embedding model. CVs uploaded before the embedding system was set up, or uploaded recently without a backfill run, do not have embeddings and are invisible in semantic mode.

Ask your system administrator to run the [embedding backfill](../runbooks/candidate-search-embedding-backfill.md).

---

### What is a VectorDistance score and what does it mean?

`VectorDistance` is a cosine distance between your query and the CV content. It ranges from `0` to `2`:

| Score | Meaning |
|-------|---------|
| `0.00` | Perfectly identical meaning |
| `0.10–0.25` | Highly similar — strong match |
| `0.26–0.40` | Moderately similar — relevant match |
| `> 0.40` | Too dissimilar — excluded automatically |

Results are sorted lowest-first. The closer to `0`, the better.

---

### How does the system understand my query semantically?

Your query text is converted into a 768-dimensional vector by an AI model (`nomic-embed-text` running locally via Ollama). The CRM then computes the geometric distance between your query vector and the pre-computed vectors stored for every CV. Candidates whose CV vectors are closest in this high-dimensional space are returned as the best semantic matches.

This is the same technique used by modern AI search engines — it captures meaning, not just words.

---

### Can I search in a language other than English?

The `nomic-embed-text` model supports multilingual embeddings. You can write your semantic query in German, English, or other languages and it will compare against CV content in any language. Quality is best for English and German.

For Full-Text search, the language depends on the SQL Server FTS language configured for the `CandidateDocuments` full-text catalog.

---

## Hybrid Search

### How is the HybridScore calculated?

$$\text{HybridScore} = \left(\frac{\text{FtsRank}}{1000} \times 0.4\right) + \left(\left(1 - \frac{\text{VectorDistance}}{2}\right) \times 0.6\right)$$

- **FtsRank** (0–1000) is the SQL Server full-text rank, normalised to 0–1 by dividing by 1000.
- **VectorDistance** (0–2) is the cosine distance, converted to a similarity (0–1) by computing `1 - distance/2`.
- Vector similarity is weighted at **60%**, FTS at **40%**.
- Score ranges from `0` (no match) to `1` (perfect match on both signals).

---

### Does a candidate need to match both FTS and semantic to appear in Hybrid results?

No. Hybrid uses a **FULL OUTER JOIN** between the FTS result set and the semantic result set. A candidate who appears in either source will be included in the results. If they only match via FTS, their VectorDistance defaults to `2.0` (worst case) in the score calculation. If they only match semantically, their FtsRank defaults to `0`.

---

### I selected Hybrid but only entered a text query (no description). What happens?

The system detects the missing vector embedding and gracefully falls back to **Full-Text mode**. You will see FTS results rather than hybrid results. To get true hybrid results, enter both an `AdvancedQuery` and ensure the mode is set to Hybrid — the UI generates the vector from your query text automatically.

---

## Scores and Ranking

### Can I sort by score?

Yes. Click the score column header (labelled `FtsRank`, `VectorDistance`, or `HybridScore` depending on the active mode) to sort ascending or descending. The default sort is always by the best score for the active mode.

---

### Why are my results not sorted by relevance?

If you manually clicked another column header (e.g. name or city), the sort switched to that column. Click the score column header to restore relevance ranking, or re-run the search (which resets the sort to default).
