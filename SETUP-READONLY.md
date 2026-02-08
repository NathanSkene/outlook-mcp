# Read-Only Outlook MCP Setup

This is a modified version with all write operations removed for security.

## Available Tools (Read-Only)

| Tool | Description |
|------|-------------|
| `authenticate` | Authenticate with Microsoft account |
| `list-emails` | List recent emails |
| `search-emails` | Search emails by query, sender, subject, etc. |
| `read-email` | Read a specific email's content |
| `list-events` | List upcoming calendar events |
| `list-folders` | List mail folders |
| `list-rules` | List inbox rules |

## Removed Tools (Write Operations)

- `send-email` - Removed
- `mark-as-read` - Removed
- `create-event`, `decline-event`, `cancel-event`, `delete-event` - Removed
- `create-folder`, `move-emails` - Removed
- `create-rule`, `edit-rule-sequence` - Removed

## Setup Steps

### 1. Create Azure App Registration

1. Go to https://portal.azure.com
2. Navigate to: Azure Active Directory > App registrations > New registration
3. Configure:
   - **Name:** `Claude Outlook Reader`
   - **Supported account types:** "Accounts in any organizational directory and personal Microsoft accounts"
   - **Redirect URI:** Web > `http://localhost:3333/auth/callback`
4. Copy the **Application (client) ID**

### 2. Configure API Permissions (READ-ONLY)

1. In the app registration, go to "API permissions"
2. Click "Add a permission" > "Microsoft Graph" > "Delegated permissions"
3. Add ONLY these permissions:
   - `offline_access`
   - `User.Read`
   - `Mail.Read`
   - `Contacts.Read`
   - `Calendars.Read`
4. **Do NOT add:** `Mail.Send`, `Mail.ReadWrite`, `Calendars.ReadWrite`

### 3. Create Client Secret

1. Go to "Certificates & secrets"
2. Click "New client secret" > Add
3. Copy the **Value** immediately (you can't see it again)

### 4. Add Credentials

Edit `/Users/nathanskene/Projects/outlook-mcp/.env`:

```
OUTLOOK_CLIENT_ID=your-application-client-id
OUTLOOK_CLIENT_SECRET=your-client-secret-value
```

### 5. Authenticate

Start the auth server:
```bash
cd /Users/nathanskene/Projects/outlook-mcp
node outlook-auth-server.js
```

In another terminal, or in Claude Desktop, use the `authenticate` tool. This will open a browser window to sign in.

### 6. Test in Claude Desktop

Restart Claude Desktop. You should see "outlook-reader" in the MCP servers list and have access to the read-only tools.

## Security Notes

- **Defense in depth:** Both the code AND the Azure permissions are read-only
- Tokens stored at: `~/.outlook-mcp-tokens.json`
- To revoke access: Delete tokens file and/or revoke in Azure Portal > App registrations > Your app > Overview > "Delete"
- Microsoft enforces permissions server-side - even if tools were restored, the token wouldn't have send permissions
