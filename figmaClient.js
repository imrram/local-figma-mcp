import axios from "axios";

export const figmaClient = axios.create({
  baseURL: "https://api.figma.com/v1",
  headers: {
    "X-Figma-Token": process.env.FIGMA_TOKEN
  }
});

export async function getComponents(fileId) {
  const res = await figmaClient.get(`/files/${fileId}`);
  return res.data;
}
