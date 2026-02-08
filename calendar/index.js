/**
 * Calendar module for Outlook MCP server
 * READ-ONLY VERSION - all write operations removed for security
 */
const handleListEvents = require('./list');
// REMOVED: const handleDeclineEvent = require('./decline');
// REMOVED: const handleCreateEvent = require('./create');
// REMOVED: const handleCancelEvent = require('./cancel');
// REMOVED: const handleDeleteEvent = require('./delete');

// Calendar tool definitions - READ-ONLY
const calendarTools = [
  {
    name: "list-events",
    description: "Lists upcoming events from your calendar",
    inputSchema: {
      type: "object",
      properties: {
        count: {
          type: "number",
          description: "Number of events to retrieve (default: 10, max: 50)"
        }
      },
      required: []
    },
    handler: handleListEvents
  }
  // REMOVED: decline-event, create-event, cancel-event, delete-event
];

module.exports = {
  calendarTools,
  handleListEvents
  // REMOVED: handleDeclineEvent, handleCreateEvent, handleCancelEvent, handleDeleteEvent
};
