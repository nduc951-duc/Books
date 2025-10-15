import express from 'express';
import * as bookModel from '../models/books.model.js';
import * as authorModel from '../models/author.model.js';

const router = express.Router();

// Lấy tất cả chuyên mục
router.get('/', async (req, res) => {

        const list = await bookModel.findAllWithAuthorId();
        res.render('vwBooks/list', {
            books: list
        });

});

router.get('/detail', async function (req, res) {
    const id = req.query.id;
    const book = await bookModel.findById(id);
    if (!book) {
      return res.redirect('/books');
    }
    res.render('vwBooks/detail', {
      book: book
    });
  });

  router.get('/create', async function (req, res) {
    const authors = await authorModel.findAll();
    res.render('vwBooks/create', {
      authors: authors
    });
  });

  router.post('/create', async function (req, res) {
    const book = 
    {
      title: req.body.title,
      cover_image_url: req.body.cover_image_url,
      summary: req.body.summary,
      review_content: req.body.review_content,
      rating: req.body.rating,
      author_id: req.body.author_id
    }
    await bookModel.add(book);
    res.redirect('/books');
  });

export default router;
