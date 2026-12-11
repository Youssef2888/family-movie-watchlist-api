import express from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { authorizeModification } from '../middleware/authorize.js';
import { getWatchlist, addMovie, updateMovie, deleteMovie } from '../utils/db.js';
const router = express.Router();
router.use(authenticate);
router.get('/:userId', (req, res) => {
  const list = getWatchlist(req.params.userId);
  res.status(200).json(list ?? []);
});
router.post('/:userId/movies', authorizeModification, (req, res) => {
  res.status(201).json(addMovie(req.params.userId, req.body));
});
router.put('/:userId/movies/:movieId', authorizeModification, (req, res) => {
  res.status(200).json(updateMovie(req.params.userId, req.params.movieId, req.body));
});
router.delete('/:userId/movies/:movieId', authorizeModification, (req, res) => {
  deleteMovie(req.params.userId, req.params.movieId);
  res.status(200).json({ message: 'Movie deleted' });
});
export default router;

بعد الكتابة: npm i، npm start، Run Tests. لو أي تست فشل ابعته بالحرف — وخصوصًا لو المشكلة في توقيع التوكن أو في توقيعات دوال db.js، ساعتها عدّل الكود على اللي الملف بيعمله فعلاً.

وبعد ما الـ 24 تست يعدّوا: repo اسمه family-movie-watchlist-api، ارفع الملفات (من غير node_modules)، Solution Link → I've completed → Submit and go to next challenge، وأكد من البروفايل.
