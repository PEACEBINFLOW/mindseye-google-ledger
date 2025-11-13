# Setup Guide: MindsEye Google Ledger

This guide walks you through creating the Google Workspace pieces that back this repo:

- Google Sheet (ledger: `nodes` + `runs`)
- Google Form (new node submissions)
- Apps Script project (forms handler + doc linker)
- Optional: template Doc for node descriptions

---

## 1️⃣ Create the Ledger Sheet

1. Go to **Google Sheets** → **Blank**.
2. Rename it to something like: `MindsEye Ledger`.
3. Note the Sheet ID in the URL:  
   `https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit`  
   → copy the `<SHEET_ID>` — you’ll paste it into `LEDGER_SHEET_ID` in `Code.gs`.

4. Create two tabs:
   - `nodes`
   - `runs`

5. In `nodes`, create a header row:

   ```text
   node_id,parent_node_id,title,prompt_type,doc_url,status,tags,created_at,updated_at
