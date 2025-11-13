/**
 * Forms handler - onFormSubmit → create a new node row in `nodes`.
 *
 * Assumes your Google Form is set to store responses in a sheet
 * within the same Spreadsheet as the `nodes` / `runs` tabs.
 *
 * Expected Form fields (in order of response columns):
 *  1. Timestamp (auto by Forms)
 *  2. Prompt title
 *  3. Prompt type
 *  4. Tags (comma-separated)
 *  5. Optional notes (ignored here, or can be stored in another sheet)
 */

function onFormSubmit(e) {
  // e.values is the submitted row
  // [0] = Timestamp, [1] = title, [2] = prompt_type, [3] = tags, [4] = notes (optional)
  var values = e && e.values ? e.values : null;
  if (!values || values.length < 3) {
    // Not enough data; ignore
    return;
  }

  var title       = values[1];
  var promptType  = values[2];
  var tags        = values[3] || '';
  // var notes    = values[4] || ''; // reserved for future use or separate sheet

  var ss = SpreadsheetApp.openById(LEDGER_SHEET_ID);
  var nodesSheet = ss.getSheetByName(NODES_SHEET_NAME);
  if (!nodesSheet) {
    // If nodes sheet doesn't exist, try initializing
    initLedgerSheets();
    nodesSheet = ss.getSheetByName(NODES_SHEET_NAME);
  }

  var nodeId = generateNodeId_();
  var now = isoNow_();

  var row = [
    nodeId,          // node_id
    '',              // parent_node_id (can be set manually later)
    title,           // title
    promptType,      // prompt_type
    '',              // doc_url (to be filled by docs_linker)
    'draft',         // status
    tags,            // tags
    now,             // created_at
    now              // updated_at
  ];

  nodesSheet.appendRow(row);

  // Automatically create & link a Doc for this node
  var lastRow = nodesSheet.getLastRow();
  var docUrl = createDocForNode_(nodeId, title);
  nodesSheet.getRange(lastRow, 5).setValue(docUrl); // col E = doc_url
}

/**
 * For manual re-attachment or debugging,
 * you can run this helper from the Script Editor:
 *
 *   reprocessFormResponses_();
 *
 * It replays existing Form responses into the nodes sheet.
 * (Use carefully to avoid duplicate nodes.)
 */
function reprocessFormResponses_() {
  var ss = SpreadsheetApp.openById(LEDGER_SHEET_ID);
  var formResponsesSheet = ss.getSheets()[0]; // assuming first sheet is Form responses
  var nodesSheet = ss.getSheetByName(NODES_SHEET_NAME);
  if (!nodesSheet) {
    initLedgerSheets();
    nodesSheet = ss.getSheetByName(NODES_SHEET_NAME);
  }

  var data = formResponsesSheet.getDataRange().getValues();
  // Skip header row
  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    var title      = row[1];
    var promptType = row[2];
    var tags       = row[3] || '';

    var nodeId = generateNodeId_();
    var now = isoNow_();

    var nodeRow = [
      nodeId,
      '',
      title,
      promptType,
      '',
      'draft',
      tags,
      now,
      now
    ];
    nodesSheet.appendRow(nodeRow);

    var lastRow = nodesSheet.getLastRow();
    var docUrl = createDocForNode_(nodeId, title);
    nodesSheet.getRange(lastRow, 5).setValue(docUrl);
  }
}
