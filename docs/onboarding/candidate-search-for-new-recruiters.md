# Candidate Advanced Search — Onboarding Guide for New Recruiters

**Audience**: New Recruiters (Day 1 / Week 1)  
**Time**: ~20 minutes to read and try

---

## Welcome

The CRM has a powerful candidate search engine that goes well beyond filtering by name or city. This guide will walk you through everything you need to know to find the right candidates quickly — even when you do not know their names.

By the end of this guide you will:

- Understand the three search modes (Full-Text, Semantic, Hybrid)
- Know which mode to choose for different situations
- Be able to run your first searches with confidence
- Know what to do when results are not what you expected

---

## Part 1 — The Big Picture: How Search Works in the CRM

Every candidate in the CRM has a profile and one or more uploaded documents (typically their CV). When a recruiter runs an Advanced Search, the CRM does not search profile fields like name or title — it searches the **full text content of the CV documents themselves**.

This means:

- A candidate with `Python` mentioned in their CV but not in a profile field *will still appear* in a Python search.
- A candidate with an excellent background but no CV uploaded *will not appear* in advanced search results.

There are three ways the CRM can search CV content:

---

### Full-Text Search — "Does the CV contain this word?"

Think of this as a very smart `Ctrl+F` across thousands of CVs simultaneously. It finds candidates whose CVs contain the words you specify.

**It understands:**
- Plurals and tenses (`manage` → also finds `manages`, `managed`, `managing`)
- Synonyms (in natural-language mode)
- Boolean logic: `Java AND NOT junior`, `NEAR((cloud, AWS), 5)`

**It does NOT understand:**
- Meaning. Searching `"software engineer"` will not find a CV that only says `"developer"`.

**When to use it**: When you know a specific word that *must* be in the CV. Job titles, technology names, certifications, company names.

---

### Semantic Search — "Does the CV *mean* the same as my description?"

This is powered by AI. You describe the type of candidate you are looking for in plain English, and the system finds CVs that are *conceptually similar* — even if they use completely different words.

**Under the hood**: Every CV in the database has been converted to a mathematical "fingerprint" of its meaning (called a vector embedding). When you run a semantic search, your query is converted to the same kind of fingerprint, and the CRM finds CVs with the closest matching fingerprints.

**Example**: You type `"experienced cloud architect with team leadership background"`. The system can find a CV that says `"led DevOps transformation, AWS infrastructure, mentored 5 engineers"` — even though none of your exact words appear in that CV.

**When to use it**: When you want to describe a profile rather than search for specific words. Great for senior or specialist roles.

**Important**: Semantic search only works for CVs that have been processed by the AI model. If a CV was just uploaded, it may take some time before it is searchable semantically. Ask your administrator if you notice this.

---

### Hybrid Search — "Give me the best of both"

Hybrid search runs Full-Text and Semantic simultaneously and combines their scores. The result is a ranked list where candidates who match both your keywords *and* your conceptual description rank highest.

**When to use it**: Almost always. If you are unsure which mode to pick, choose Hybrid — it casts the widest net while still ranking the best matches at the top.

---

## Part 2 — Your First Searches

### Exercise 1: Full-Text Search

Goal: Find all candidates who have `Scrum` in their CV.

1. Go to **Candidates → Worklist**.
2. Click **Advanced Search**.
3. In the **Advanced Query** field, type: `Scrum`
4. Set **Mode** to **Full-Text**.
5. Click **Search**.

You should see a list of candidates ranked by `FtsRank`. The higher the rank, the more prominently Scrum appears in their CV.

**Try a boolean query**: Type `Scrum AND (Java OR Python)` — this finds candidates who mention Scrum *and* either Java or Python in their CV.

---

### Exercise 2: Semantic Search

Goal: Find candidates who are conceptually a good fit for a backend engineering role.

1. In the **Advanced Query** field, type:  
   `experienced backend developer with REST API and database experience`
2. Set **Mode** to **Semantic**.
3. Click **Search**.

You should see a list sorted by `VectorDistance`. Scores closer to `0` are better matches. Note that candidates who never used the words "backend" or "REST API" in their CV can still appear if their overall CV profile matches your description.

---

### Exercise 3: Hybrid Search

Goal: Find candidates specifically mentioning `Java` who also broadly fit a senior software engineer profile.

1. In the **Advanced Query** field, type:  
   `senior Java software engineer with cloud and microservices experience`
2. Set **Mode** to **Hybrid**.
3. Click **Search**.

Results are sorted by `HybridScore`. Candidates with both strong keyword matches and semantic similarity rank highest.

---

## Part 3 — Reading the Results

| Column | Mode | What it means |
|--------|------|--------------|
| `FtsRank` | Full-Text | 0–1000. Higher = better keyword match. |
| `VectorDistance` | Semantic | 0–2. **Lower = better** semantic match. Scores > 0.40 are excluded. |
| `HybridScore` | Hybrid | 0–1. Higher = better combined match. |

**Default sort**: The CRM automatically sorts by the best score for the active mode. You can click any column header to change the sort.

---

## Part 4 — When Things Don't Work As Expected

### "I got an 'invalid search query' error"

You have a syntax error in a boolean Full-Text query. The most common fix is to remove special characters, close all quotes and parentheses, or simplify to plain text. See [FAQ](../faq/candidate-search-faq.md) for specific error patterns.

### "Semantic search returns very few results"

Some CVs may not yet have been processed by the AI model. Use Full-Text or Hybrid mode as a workaround, and ask your administrator to run the embedding backfill.

### "I can't find a candidate I know exists"

- Check if the candidate has a CV uploaded (profile documents section).
- Try a simpler, broader query.
- Try a different mode — what Full-Text misses, Semantic may find, and vice versa.
- The candidate may be filtered out by a standard filter (GDPR status, category, owner). Check those filters.

---

## Part 5 — Quick Reference Card

| I want to… | Use this mode | Example query |
|-----------|--------------|---------------|
| Find everyone who mentions "SAP" | Full-Text | `SAP` |
| Find Java + Spring developers (not junior) | Full-Text | `Java AND Spring AND NOT junior` |
| Find an exact phrase | Full-Text | `"project manager"` |
| Describe a profile in plain English | Semantic | `experienced HR business partner with talent acquisition background` |
| Broad search combining keyword + description | Hybrid | `senior C# developer with cloud and leadership experience` |
| Not sure — want best results | **Hybrid** | any query |

---

## Next Steps

- [How-to Guide: Step-by-step instructions](../how-to/how-to-use-candidate-advanced-search.md)
- [Workflow: End-to-end recruiting flow with search](../workflows/candidate-search-workflow.md)
- [FAQ: Common questions](../faq/candidate-search-faq.md)
- [Introduction: Technical explanation of the search modes](../candidate-advanced-search/INTRODUCTION.md)
