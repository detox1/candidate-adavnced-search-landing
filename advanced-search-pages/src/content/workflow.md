# Candidate Search Workflow

**Audience**: Recruiters, Recruiting Managers  
**App**: `crm-backend` (CRM MVC)

---

## Overview

This workflow describes how a recruiter uses Candidate Advanced Search to identify suitable candidates for an open position, from opening the search panel through to adding results to a hotlist or a recruiting process.

---

## Process Flow

```mermaid
flowchart TD
    A([Recruiter opens Candidate Worklist]) --> B{Need advanced\nsearch?}
    B -- No --> C[Use standard column filters]
    B -- Yes --> D[Click Advanced Search]

    D --> E{What do you\nhave?}

    E -- Keywords / boolean terms --> F[FullText Search]
    E -- Natural-language description --> G[Semantic Search]
    E -- Both keywords + description --> H[Hybrid Search]

    F --> F1["Enter AdvancedQuery\n(e.g. 'Java AND Spring AND microservices')"]
    F1 --> F2[Select mode: Full-Text]

    G --> G1["Enter AdvancedQuery\n(e.g. 'senior backend engineer with cloud experience')"]
    G1 --> G2[Select mode: Semantic]

    H --> H1["Enter AdvancedQuery + natural-language description"]
    H1 --> H2[Select mode: Hybrid]

    F2 & G2 & H2 --> I[Submit search]

    I --> J{Results\nreturned?}
    J -- No results --> K{InvalidFtsQuery?}
    K -- Yes --> L[Refine FTS syntax\nsee FAQ]
    K -- No --> M[Broaden search terms\nor switch mode]
    L & M --> D

    J -- Results returned --> N[Review ranked candidate list\n- FtsRank / VectorDistance / HybridScore visible]

    N --> O{Candidate\nsuitable?}
    O -- Yes --> P[Open candidate profile]
    P --> Q{Next action}
    Q -- Add to hotlist --> R[Add to Hotlist]
    Q -- Add to process --> S[Assign to Job Opening / Prospect]
    Q -- Further review --> T[Open CV / documents]
    O -- No --> N

    R & S --> U([Recruiting process continues])
```

---

## Steps

### 1. Open the Candidate Worklist

Navigate to **Candidates → Worklist** in the CRM.

### 2. Decide Which Search Mode to Use

| Situation | Recommended mode |
|-----------|-----------------|
| You know the exact job title, technology, or keyword that must appear in the CV | **Full-Text** |
| You want to describe the *type of person* you are looking for, even if they use different words | **Semantic** |
| You have a specific keyword requirement *and* a broader profile description | **Hybrid** |
| You just want to filter by city, category, or name | Standard filters (no advanced search needed) |

### 3. Write Your Query

#### Full-Text examples

| Goal | Query |
|------|-------|
| Must have Java and Spring | `Java AND Spring` |
| Has Java or Python, not junior | `(Java OR Python) AND NOT junior` |
| Exact phrase | `"machine learning engineer"` |
| Words near each other | `NEAR((cloud, AWS), 5)` |
| Stemmed forms of a word | `FORMSOF(INFLECTIONAL, manage)` |
| Plain natural language (free-text) | `senior backend developer with leadership experience` |

> **Tip**: If you use `AND`, `OR`, `NOT`, `NEAR`, `FORMSOF`, `ISABOUT`, quotes, or parentheses, the system uses structured boolean matching. Otherwise, it uses natural-language free-text matching automatically.

#### Semantic / Hybrid examples

Describe the candidate in plain English as you would to a colleague:

- `I need a fullstack C# developer with experience in cloud architecture and team leadership`
- `Senior sales manager with a background in SaaS and enterprise accounts`
- `HR business partner experienced in talent acquisition for tech companies`

The longer and more specific your description, the better the semantic results.

### 4. Submit the Search

Click **Search**. The CRM returns a ranked list:

| Mode | Score column | Interpretation |
|------|-------------|----------------|
| Full-Text | `FtsRank` (0–1000) | Higher = stronger keyword match |
| Semantic | `VectorDistance` (0–2) | **Lower** = more similar meaning (0 = identical) |
| Hybrid | `HybridScore` (0–1) | Higher = best combined match |

Results are sorted automatically by the best score for the active mode. You can also sort manually by clicking the score column header.

### 5. Review and Act

- Click a candidate row to open the profile.
- Click the CV icon to open the uploaded document.
- Use the **Add to Hotlist** or **Assign to Process** buttons to move the candidate forward.

### 6. Refine If Needed

If the results are not satisfactory:

- Too few results: switch from Full-Text to Semantic or Hybrid, or broaden your terms.
- Too many irrelevant results: add `AND NOT` clauses, or switch to Full-Text with stricter terms.
- Error message "invalid search query": check your boolean syntax (see [FAQ](../faq/candidate-search-faq.md)).

---

## Roles & Responsibilities

| Role | Responsibility |
|------|---------------|
| **Recruiter** | Formulates queries, reviews results, acts on candidates |
| **Recruiting Manager** | Reviews shortlists, approves candidate progression |
| **System / DevOps** | Keeps Ollama running, runs embedding backfill after bulk CV uploads |

---

## Related Runbooks

- [Candidate Search Embedding Backfill](../runbooks/candidate-search-embedding-backfill.md) — required after bulk CV uploads for semantic/hybrid results to be complete
- [How to Use Candidate Advanced Search](../how-to/how-to-use-candidate-advanced-search.md) — step-by-step UI guide
