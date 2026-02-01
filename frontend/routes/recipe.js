import express from 'express';
import fs from "fs";
const router = express.Router();

/* GET recipe page. */
router.get('/:id', (req, res) => {
    const rawData = fs.readFileSync('data/' + req.params.id +'.json', 'utf8');
    const data = JSON.parse(rawData);
    res.render('main/recipe', data);
});

export default router;
