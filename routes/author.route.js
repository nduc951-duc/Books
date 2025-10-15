import express from 'express';
import * as authorModel from '../models/author.model.js';
 
const router = express.Router();

router.get('/', async (req, res) => {

        const list = await authorModel.findAll();
        res.render('vwAuthors/list', {
            authors: list
        });

});

 router.get('/create', async function (req, res) {
    res.render('vwAuthors/create', {
    });
  });

  router.post('/create', async function (req, res) {
    const author = 
    {
      name: req.body.name,
    }
    await authorModel.add(author);
    res.redirect('/authors');
  });

export default router;
