export function extractFrames(node, frames = []) {
  if (node.type === "FRAME") {
    frames.push({
      id: node.id,
      name: node.name,
      width: node.absoluteBoundingBox?.width,
      height: node.absoluteBoundingBox?.height
    });
  }

  if (node.children) {
    for (const child of node.children) {
      extractFrames(child, frames);
    }
  }

  return frames;
}
