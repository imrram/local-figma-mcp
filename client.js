import "dotenv/config";
import { Client } from "@modelcontextprotocol/sdk/client";
import {
  StdioClientTransport,
  getDefaultEnvironment
} from "@modelcontextprotocol/sdk/client/stdio.js";

const fileId = process.argv[2];

if (!fileId) {
  process.stderr.write("Usage: node client.js <figmaFileId>\n");
  process.exit(1);
}

const env = {
  ...getDefaultEnvironment(),
  ...(process.env.FIGMA_TOKEN ? { FIGMA_TOKEN: process.env.FIGMA_TOKEN } : {})
};

const transport = new StdioClientTransport({
  command: "node",
  args: ["server.js"],
  cwd: process.cwd(),
  env
});

const client = new Client({
  name: "local-figma-mcp-client",
  version: "0.1.0"
});

try {
  await client.connect(transport);

  const result = await client.callTool({
    name: "get_figma_frames",
    arguments: { fileId }
  });

  const textParts = (result.content || [])
    .filter((p) => p.type === "text")
    .map((p) => p.text);

  process.stdout.write(textParts.join("\n"));
  if (!textParts.length) {
    process.stdout.write(JSON.stringify(result, null, 2));
  }
  process.stdout.write("\n");
} finally {
  if (typeof transport.close === "function") {
    await transport.close();
  }
}
