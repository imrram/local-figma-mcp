import "dotenv/config";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { figmaClient } from "./figmaClient.js";
import { extractFrames } from "./extractors/extractFrames.js";

const server = new McpServer({
  name: "figma-mcp",
  version: "0.1.0"
});

server.registerTool(
  "get_figma_frames",
  {
    description: "Get all frames from a Figma file",
    inputSchema: {
      fileId: z.string()
    }
  },
  async (args) => {
    const fileId = args?.fileId;
    if (typeof fileId !== "string" || fileId.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: "Missing required parameter: fileId"
          }
        ],
        isError: true
      };
    }

    const res = await figmaClient.get(`/files/${fileId}`);
    const document = res.data.document;
    const frames = extractFrames(document);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(frames, null, 2)
        }
      ]
    };
  }
);

await server.connect(new StdioServerTransport());
