import { Readable } from "stream";

/**
 * Sets up external image url proxy for an Express application.
 * Renders images via Express server (e.g., /proxy?url=https%3A//example.jpg/200/300)
 *
 * - Stable public image URL
 * - Provides interface for optional cache, resize, compress, reformat of external images
 *
 * @param {import('express').Application} app - The Express application instance.
 */
export const setupImageProxy = (app) => {
    app.get('/proxy', async (req, res) => {
        const { url } = req.query;
        const response = await fetch(decodeURIComponent(url));
        res.set('Content-Type', response.headers.get('content-type'));
        Readable.fromWeb(response.body).pipe( res );
    });
}