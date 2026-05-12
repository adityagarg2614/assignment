import { OverlayConfig } from "../types";

export async function generateGreetingCard(params: {
  backgroundURL: string;
  avatarURL: string;
  displayName: string;
  config: OverlayConfig;
}): Promise<HTMLCanvasElement> {
  const canvas = document.createElement("canvas");
  // Set high resolution for quality sharing
  canvas.width = 1080;
  canvas.height = 1350; // 4:5 portrait ratio
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Could not get canvas context");
  }

  // 1. Draw background image
  const bg = await loadImage(params.backgroundURL);
  ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);

  // 2. Draw name banner (dark semi-transparent rectangle at top)
  // Based on reference images: centered banner
  const bannerHeight = 100;
  const bannerY = 40;
  ctx.fillStyle = "rgba(30, 30, 30, 0.8)";
  ctx.fillRect(100, bannerY, canvas.width - 200, bannerHeight);

  // 3. Draw display name text
  ctx.font = `bold ${params.config.fontSize || 40}px ${params.config.fontFamily || "Inter, sans-serif"}`;
  ctx.fillStyle = params.config.fontColor || "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(params.displayName, canvas.width / 2, bannerY + bannerHeight / 2);

  // 4. Draw circular avatar
  const { avatarPosition, avatarSize } = params.config;
  const avatar = await loadImage(params.avatarURL);
  
  const cx = avatarPosition.x + avatarSize / 2;
  const cy = avatarPosition.y + avatarSize / 2;
  const r = avatarSize / 2;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(avatar, avatarPosition.x, avatarPosition.y, avatarSize, avatarSize);
  ctx.restore();

  // 5. Draw green circular border around avatar
  ctx.beginPath();
  ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
  ctx.strokeStyle = "#22c55e"; // Success green
  ctx.lineWidth = 10;
  ctx.stroke();

  return canvas;
}

// Helper: load image as HTMLImageElement (handles CORS)
export function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (!url.startsWith("data:")) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => resolve(img);
    img.onerror = (err) => {
      console.error("Failed to load image:", url, err);
      reject(new Error(`Failed to load image: ${url}`));
    };
    img.src = url;
  });
}
