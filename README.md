# MindsEye Google Ledger

A Google Workspace–native **Prompt Evolution Tree (PET)** and **experiment ledger** for MindsEye.

This repo defines:

- The **schema** for your Prompt Evolution Tree (nodes + runs)
- A **Google Sheets–based ledger** (`nodes` + `runs` tabs)
- A **Google Form** for adding new prompt nodes
- **Apps Script** to:
  - capture form submissions → ledger rows
  - auto-create a linked Google Doc per node
  - keep everything indexed by `node_id`

MindsEye and other repos (orchestrator, workspace automation, devlog, analytics) treat this ledger as the **single source of truth**.

---

## 🔧 Components

### 1. Google Sheets (the ledger)

You’ll create a Sheet with at least two tabs:

- `nodes` — each row = a prompt / PET node
- `runs` — each row = a single experiment / model run

The column definitions live in:

- `schema/ledger_columns.md`

### 2. Google Form (prompt intake)

A Form that lets you (or collaborators) create *new nodes* without touching the Sheet.

Typical fields:

- Prompt title
- Prompt type
- Tags
- Optional: short description / notes

The Form responses are connected to the `nodes` sheet via Apps Script.

### 3. Google Docs (long-form prompt descriptions)

For each node, the script will:

- Create a new Doc (optionally from a template)
- Insert basic metadata + an editable prompt section
- Store the `doc_url` on the `nodes` sheet

---

## 📁 Repo Structure

```text
mindseye-google-ledger/
├─ README.md
├─ LICENSE
├─ schema/
│  ├─ prompt_evolution_tree.md
│  └─ ledger_columns.md
├─ apps-script/
│  ├─ Code.gs
│  ├─ forms_handler.gs
│  └─ docs_linker.gs
├─ examples/
│  ├─ sample_ledger_export.csv
│  └─ prompt_tree_example.json
└─ docs/
   └─ SETUP_GOOGLE_WORKSPACE.md
