import express from 'express';
import fs from "fs";
const router = express.Router();

/* GET home page. */
// Sets up Nunjucks templating from .json file(s)
router.get('/', (req, res) => {
    const rawData = fs.readFileSync('data/aeb9d58b-7eb0-4110-acc2-960d7c593e8e.json', 'utf8');
    const data = JSON.parse(rawData);
    res.render('main/index', data);
});

// Make an API call with `Axios` and `middleware-axios`
// GET users from external API
router.get('/users', async (req, res, next) => {
  try {
      // Use the Axios instance attached to the request object
      const response = await req.axiosMiddleware.get('https://jsonplaceholder.typicode.com/users');
      res.json(response.data);
  } catch (error) {
      next(error);
  }
});

export default router;
