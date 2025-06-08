import { createRouteHandler } from "uploadthing/next";

import { ourFileRouter } from "./core";

/**
 * @swagger
 * /api/uploadthing:
 *   get:
 *     summary: Handle file upload configuration
 *     tags: [Upload]
 *     responses:
 *       200:
 *         description: Upload configuration
 *   post:
 *     summary: Handle file uploads
 *     tags: [Upload]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       200:
 *         description: File uploaded successfully
 *       401:
 *         description: Unauthorized
 *       400:
 *         description: Invalid file
 *       500:
 *         description: Upload failed
 */
// Export routes for Next App Router
export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,

  // Apply an (optional) custom config:
  // config: { ... },
});
