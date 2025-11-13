/**
 * Docs linker - creates / links Docs for nodes.
 *
 * Uses optional GOOGLE_DOCS_TEMPLATE_ID from Code.gs.
 */

/**
 * Creates a Google Doc for a node and returns its URL.
 *
 * @param {string} nodeId - The node_id.
 * @param {string} title  - The human-friendly title.
 * @returns {string} The URL of the created doc.
 */
function createDocForNode_(nodeId, title) {
  var doc;
  if (GOOGLE_DOCS_TEMPLATE_ID && GOOGLE_DOCS_TEMPLATE_ID.trim() !== '') {
    var template = DocumentApp.openById(GOOGLE_DOCS_TEMPLATE_ID);
    doc = template.makeCopy('[' + nodeId + '] ' + title);
  } else {
    doc = DocumentApp.create('[' + nodeId + '] ' + title);
  }

  var docId = doc.getId();
  var docUrl = doc.getUrl();

  // Optionally, write some basic metadata into the Doc
  var body = DocumentApp.openById(docId).getBody();
  body.clear();
  body.appendParagraph('Node ID: ' + nodeId).setHeading(DocumentApp.ParagraphHeading.HEADING2);
  body.appendParagraph('Title: ' + title);
  body.appendParagraph('Created at: ' + isoNow_());
  body.appendParagraph('');
  body.appendParagraph('--- Prompt Notes ---').setHeading(DocumentApp.ParagraphHeading.HEADING3);
  body.appendParagraph('\nDescribe the intent, constraints, and evolution of this prompt here.\n');

  return docUrl;
}

/**
 * Go through all nodes without a doc_url and create Docs for them.
 * Can be run from the custom menu.
 */
function linkDocsForMissingNodes() {
  var ss = SpreadsheetApp.openById(LEDGER_SHEET_ID);
  var sheet = ss.getSheetByName(NODES_SHEET_NAME);
  if (!sheet) {
    SpreadsheetApp.getUi().alert('nodes sheet not found.');
    return;
  }

  var data = sheet.getDataRange().getValues();
  // Header row indices
  var HEADER_ROW = 0;
  var COL_NODE_ID = 0; // A
  var COL_TITLE   = 2; // C
  var COL_DOC_URL = 4; // E

  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    var nodeId = row[COL_NODE_ID];
    var title  = row[COL_TITLE];
    var docUrl = row[COL_DOC_URL];

    if (!nodeId || !title) continue;
    if (docUrl && docUrl.toString().trim() !== '') continue;

    var newUrl = createDocForNode_(nodeId, title);
    sheet.getRange(i + 1, COL_DOC_URL + 1).setValue(newUrl);
  }

  SpreadsheetApp.getUi().alert('Docs linked for nodes missing doc_url.');
}
