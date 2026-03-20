import path from "path";
import fs from "fs";
import express, { type Express } from "express";

/**
 * Serve video files from attached_assets/ at /videos/:filename
 * express.static handles byte-range (Accept-Ranges) automatically,
 * which is required for video seeking to work in the browser.
 */
export function serveVideos(app: Express) {
  const videosDir = path.resolve(process.cwd(), "attached_assets");
  if (!fs.existsSync(videosDir)) {
    console.warn("[videos] attached_assets/ not found — video route disabled");
    return;
  }
  app.use(
    "/videos",
    (req, _res, next) => {
      req.url = req.url.split("?")[0];
      next();
    },
    express.static(videosDir, {
      maxAge: "7d",
      immutable: true,
    }),
  );
}
