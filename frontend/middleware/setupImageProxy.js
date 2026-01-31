import { Readable } from "stream";
import config from '../config.js';

/**
 * Sets up external image url proxy for an Express application.
 * Renders images via Express server (e.g., /proxy?url=https%3A//example.jpg/200/300)
 *
 * - Stable public image URL
 * - Provides interface for optional cache, resize, compress, reformat of external images
 * - Whitelist of permitted values prevents SSRF (arbitrary URL) attacks
 *
 * @param {import('express').Application} app - The Express application instance.
 */
export const setupImageProxy = (app) => {
    app.get('/proxy', async (req, res) => {
        const { url } = req.query;
        if (!isWhitelisted(req, res)) {
            return res.status(404).send('Expected URI host to be whitelisted');
        }

        const response = await fetch(decodeURIComponent(url));
        res.set('Content-Type', response.headers.get('content-type'));
        Readable.fromWeb(response.body).pipe( res );
    });
}

/**
 * Checks whether the request hostname is included in the configured whitelist.
 *
 * @param { Request } req - The Express request object.
 * @param { Response } res - The Express response object.
 * @returns { boolean } Sends a 404 response if the hostname is not whitelisted; otherwise continues execution.
 */
const isWhitelisted = ( req, res ) => {
    let whitelist = config.WHITELIST;
    if (whitelist.length) {
        const { url } = req.query;
        const parts = new URL( url );
        if (parts.hostname) {
            let any = false, _i, _len;
            if (typeof whitelist === 'string') {
                whitelist = whitelist.split(',');
            }
            for (_i = 0, _len = whitelist.length; _i < _len; _i++) {
                if (typeof whitelist[_i] === 'string') {
                    // Escape periods and add anchor.
                    whitelist[_i] = new RegExp(whitelist[_i].replaceAll('.', '\\.') + '$')
                }
                if (whitelist[_i].test(parts.hostname)) {
                    any = true;
                    break;
                }
            }
            return any;
        }
    }
}