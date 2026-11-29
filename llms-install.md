# Install ValuEdge MCP in Cline

ValuEdge is a hosted remote MCP server. Do not clone or build a local server.

## Add the server

In Cline's MCP Servers panel, use Remote Servers and enter:

- Server name: `valuedge`
- Server URL: `https://valuedge.app/mcp`
- Transport: Streamable HTTP

For Cline CLI, run:

```sh
cline mcp add valuedge https://valuedge.app/mcp --transport http --yes
```

The equivalent entry in Cline's `cline_mcp_settings.json` is:

```json
{
  "mcpServers": {
    "valuedge": {
      "type": "streamableHttp",
      "url": "https://valuedge.app/mcp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

No API key needs to be copied. Public security lookup can be available before sign-in; metered stock research and private account tools require ValuEdge OAuth and the applicable account allowance. Complete the ValuEdge sign-in flow shown by the client. Authentication is tied to the user who authorizes the connection.

## Scope and privacy

ValuEdge retrieves investment research and authorized account data. Where exposed by the client and permitted by the user's OAuth scopes, separately permissioned tools can edit watchlists, manual portfolio records or Smart Alerts monitoring after an explicit user request and any required confirmation. These tools do not place or cancel brokerage orders, transfer funds, or edit broker-synced records.

Data returned by ValuEdge is shared with the connected AI provider and may be processed under that provider's terms and privacy practices.

## Sources and verification status

Endpoint, access model, and permission claims: https://valuedge.app/connect, https://valuedge.app/terms, and https://valuedge.app/privacy. Cline remote HTTP configuration: https://github.com/cline/cline/blob/main/docs/mcp/mcp-overview.mdx.

Cline CLI 3.0.74 accepted the add command and generated the expected Streamable HTTP configuration in an isolated test. The CLI configuration was not followed by successful live connection or tool discovery. A direct initialize request from the test environment was blocked by Cloudflare HTTP 403 error 1010 (`browser_signature_banned`); no tools were called and OAuth was not tested. Cloudflare said not to retry from that environment. Therefore Cline setup has not been verified end to end, and this cannot be marked as a successful Cline installation test for marketplace submission.
