# Prompt Evolution Tree (PET) Schema

The Prompt Evolution Tree (PET) is a **directed graph** of prompts and their variations, stored in the `nodes` sheet of the ledger.

Each **node** represents:

- A prompt (or meta-prompt)
- Its type and role in the system
- Links to descriptive artifacts (Docs, assets)
- Relationships to parent / ancestor prompts

Each **run** represents:

- A single execution of a node’s prompt
- The model used, context, and evaluation data

---

## 🌲 Node Schema (logical)

Each node has:

- `node_id` — globally unique identifier (e.g. `PET-00001`)
- `parent_node_id` — optional; `""` or `ROOT` if top-level
- `title` — human-readable name of the prompt
- `prompt_type` — category (e.g. `workspace_automation`, `devlog`, `summarizer`)
- `doc_url` — link to Google Doc that describes the prompt
- `status` — e.g. `draft`, `active`, `archived`
- `tags` — comma-separated labels (e.g. `gmail,summary,v1`)
- `created_at` — ISO datetime
- `updated_at` — ISO datetime

These fields are stored as columns in the `nodes` sheet.

---

## 🧪 Run Schema (logical)

Each run has:

- `run_id` — unique identifier for this execution
- `node_id` — foreign key → which node was run
- `model` — model identifier (e.g. `gemini-1.5-pro`)
- `run_context` — surface or app (e.g. `gmail`, `docs`, `forms`, `cli`)
- `input_ref` — reference to input payload (URL, ID, or short label)
- `output_ref` — reference to result (URL, ID, or summary label)
- `score` — numeric evaluation (0–1, 0–100, etc.)
- `notes` — free-form notes
- `run_time` — ISO datetime

These fields are stored as columns in the `runs` sheet.

---

## 🧾 JSON Example

Example JSON node (also represented in `examples/prompt_tree_example.json`):

```json
{
  "node_id": "PET-00001",
  "parent_node_id": "",
  "title": "Summarize Gmail threads into a daily digest",
  "prompt_type": "workspace_automation",
  "doc_url": "https://docs.google.com/document/d/EXAMPLE",
  "status": "active",
  "tags": ["gmail", "summary", "digest"],
  "created_at": "2025-11-10T09:30:00Z",
  "updated_at": "2025-11-10T10:05:00Z"
}
