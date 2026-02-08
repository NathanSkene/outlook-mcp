/**
 * Folder management module for Outlook MCP server
 * READ-ONLY VERSION - create and move operations removed for security
 */
const handleListFolders = require('./list');
// REMOVED: const handleCreateFolder = require('./create');
// REMOVED: const handleMoveEmails = require('./move');

// Folder management tool definitions - READ-ONLY
const folderTools = [
  {
    name: "list-folders",
    description: "Lists mail folders in your Outlook account",
    inputSchema: {
      type: "object",
      properties: {
        includeItemCounts: {
          type: "boolean",
          description: "Include counts of total and unread items"
        },
        includeChildren: {
          type: "boolean",
          description: "Include child folders in hierarchy"
        }
      },
      required: []
    },
    handler: handleListFolders
  }
  // REMOVED: create-folder, move-emails
];

module.exports = {
  folderTools,
  handleListFolders
  // REMOVED: handleCreateFolder, handleMoveEmails
};
