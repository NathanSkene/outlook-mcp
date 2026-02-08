/**
 * Email rules management module for Outlook MCP server
 * READ-ONLY VERSION - create and edit operations removed for security
 */
const handleListRules = require('./list');
// REMOVED: const handleCreateRule = require('./create');
// REMOVED: handleEditRuleSequence function

// Rules management tool definitions - READ-ONLY
const rulesTools = [
  {
    name: "list-rules",
    description: "Lists inbox rules in your Outlook account",
    inputSchema: {
      type: "object",
      properties: {
        includeDetails: {
          type: "boolean",
          description: "Include detailed rule conditions and actions"
        }
      },
      required: []
    },
    handler: handleListRules
  }
  // REMOVED: create-rule, edit-rule-sequence
];

module.exports = {
  rulesTools,
  handleListRules
  // REMOVED: handleCreateRule, handleEditRuleSequence
};
